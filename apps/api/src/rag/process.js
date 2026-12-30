import { readFile, readdir } from "node:fs/promises";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";
import { chunkMarkdown, parseFormatter } from "./markdown.js";
import { readPdf } from "./pdf.js";
import { generateHash, isUnchanged, removeDocument, saveDocument } from "./store.js";

const KNOWLEDGE = fileURLToPath(new URL("../../../../content/knowledge/", import.meta.url));
const SPLIT_AT_H3 = ["cau-hoi-thuong-gap"]; // mỗi câu hỏi ### là một đoạn
const dryRun = process.argv.includes("--dry");

async function listFiles(folder, ext) {
  const names = await readdir(join(KNOWLEDGE, folder));
  return names.filter((n) => n.endsWith(ext)).sort().map((n) => join(KNOWLEDGE, folder, n));
}

async function loadModules(db) {
  const { rows } = await db.query(
    "SELECT id, slug, title, body_md FROM modules ORDER BY id");
  return rows.map((m) => ({
    slug: m.slug,
    sourceType: "module",
    title: m.title,
    moduleId: m.id,
    chunks: chunkMarkdown(m.body_md.replaceAll("\r\n", "\n"), { skip: ["Mục tiêu bài học"] }),
  }));
}

async function loadMarkdown() {
  const docs = [];
  for (const path of await listFiles("md", ".md")) {
    const slug = basename(path, ".md");
    const text = (await readFile(path, "utf8")).replaceAll("\r\n", "\n");
    const { meta, body } = parseFormatter(text);
    if (!meta.title) throw new Error(`${slug}.md thiếu title ở đầu file`);
    const level = SPLIT_AT_H3.includes(slug) ? 3 : 2;
    docs.push({ slug, sourceType: "md", title: meta.title, bodyMd: body, chunks: chunkMarkdown(body, { level }) });
  }
  return docs;
}

async function loadPdfs() {
  const docs = [];
  for (const path of await listFiles("pdf", ".pdf")) {
    const slug = basename(path, ".pdf");
    const { title, chunks } = await readPdf(await readFile(path));
    docs.push({ slug, sourceType: "pdf", title: title || slug, chunks });
  }
  return docs;
}

const db = new pg.Pool({ connectionString: process.env.DATABASE_URL });
try {
  const docs = [...(await loadModules(db)), ...(await loadMarkdown()), ...(await loadPdfs())];

  if (dryRun) {
    for (const doc of docs) {
      console.log(`\n[${doc.sourceType}] ${doc.slug}: ${doc.chunks.length} đoạn`);
      for (const c of doc.chunks) {
        console.log(`  - ${c.heading}${c.page ? ` (trang ${c.page})` : ""}: ${c.content.length} ký tự`);
      }
    }
  } else {
    const { embedDocs } = await import("./embed.js"); // chỉ cần API key khi nạp thật
    for (const doc of docs) {
      const hash = generateHash(JSON.stringify([doc.title, doc.chunks]));
      if (await isUnchanged(db, doc.slug, hash)) {
        console.log(`Bỏ qua  ${doc.slug}`);
        continue;
      }
      const vectors = await embedDocs(doc.title, doc.chunks);
      await saveDocument(db, { ...doc, contentHash: hash }, doc.chunks, vectors);
      console.log(`Đã nạp  ${doc.slug} (${doc.chunks.length} đoạn)`);
    }
    const removed = await removeDocument(db, docs.map((d) => d.slug));
    if (removed) console.log(`Đã xoá ${removed} tài liệu không còn file`);
  }
  console.log(`\nTổng: ${docs.length} tài liệu, ${docs.reduce((n, d) => n + d.chunks.length, 0)} đoạn`);
} finally {
  await db.end();
}