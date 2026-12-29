import pg from "pg";
import { generateHash, isUnchanged, saveDocument, searchChunks } from "../rag/store.js";

const db = new pg.Pool({ connectionString: process.env.DATABASE_URL });

// Vector giả: 768 số, chỉ vị trí i bằng 1
const fake = (i) => Array.from({ length: 768 }, (_, k) => (k === i ? 1 : 0));

const doc = { slug: "test-doc", sourceType: "md", title: "Thử nghiệm", bodyMd: "# Thử", contentHash: generateHash("# Thử") };
const chunks = [
  { heading: "Mục A", content: "Nội dung A" },
  { heading: "Mục B", content: "Nội dung B" },
];

try {
  console.log("Trước khi lưu, đã có chưa:", await isUnchanged(db, doc.slug, doc.contentHash));
  
  // Lưu tàu liệu và các chunk với vector giả
  await saveDocument(db, doc, chunks, [fake(0), fake(1)]);
  await saveDocument(db, doc, chunks, [fake(0), fake(1)]); // chạy lại không bị trùng
  console.log("Sau khi lưu, đã có chưa:", await isUnchanged(db, doc.slug, doc.contentHash));

  // Tìm kiếm chunk gần nhất với vector giả
  const [top] = await searchChunks(db, fake(1));
  console.log("Gần nhất:", top.heading, "| điểm:", top.score);
} finally {
  await db.query("DELETE FROM documents WHERE slug = $1", [doc.slug]);
  await db.end();
}