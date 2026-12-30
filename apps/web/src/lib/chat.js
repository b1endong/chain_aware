import { slugify } from "./format";

function chatError(code) {
  return Object.assign(new Error(code), { code });
}

/**
 * Gọi POST /api/chat và đọc câu trả lời theo từng dòng JSON.
 * onEvent nhận { type: "sources", sources } hoặc { type: "text", t }.
 * Lỗi được ném ra kèm err.code để dùng với getErrorMessage().
 * Dùng fetch thay cho axios vì axios chờ đủ response rồi mới trả về.
 */
export async function streamChat({ question, history, signal, onEvent }) {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question, history }),
    signal,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw chatError(body?.error ?? "ai_unavailable");
  }

  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += value;
    const lines = buffer.split("\n");
    buffer = lines.pop(); // dòng cuối có thể chưa trọn, giữ lại cho lần đọc sau

    for (const line of lines) {
      const event = JSON.parse(line);
      if (event.type === "done") return;
      if (event.type === "error") throw chatError(event.error);
      onEvent(event);
    }
  }
  throw chatError("ai_unavailable"); // mất kết nối trước khi nhận được "done"
}

/** Đường dẫn tới đúng mục (hoặc đúng trang PDF) của một nguồn */
export function sourceHref(source) {
  if (source.source_type === "pdf") {
    return `/api/knowledge/pdf/${source.slug}.pdf#page=${source.page_number ?? 1}`;
  }
  const page = source.source_type === "module" ? `/modules/${source.module_id}` : `/docs/${source.slug}`;
  return `${page}#${slugify(source.heading)}`;
}

const CITATION = /\[(\d+(?:\s*,\s*\d+)*)\]/g; // khớp [2] và cả [1, 2]

/** Đổi [n] thành link Markdown, bỏ các số không có trong danh sách nguồn */
export function linkCitations(text, sources) {
  return text.replace(CITATION, (_match, numbers) =>
    numbers
      .split(",")
      .map((n) => sources.find((s) => s.n === Number(n)))
      .filter(Boolean)
      .map((s) => `[${s.n}](${sourceHref(s)})`)
      .join(""),
  );
}

/** Chỉ các nguồn mà câu trả lời thật sự nhắc tới */
export function citedSources(text, sources) {
  const numbers = [...text.matchAll(CITATION)].flatMap((m) => m[1].split(",").map(Number));
  return sources.filter((s) => numbers.includes(s.n));
}
