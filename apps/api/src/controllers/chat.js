import z from "zod";
import { streamAnswer } from "../rag/answer.js";
import { embedQuery } from "../rag/embed.js";
import { hasSecret } from "../rag/secrets.js";
import { searchChunks } from "../rag/store.js";

const MIN_SCORE = 0.6; // đoạn có điểm thấp hơn coi như không liên quan
const TIMEOUT_MS = 120_000;
const NOT_FOUND = "Mình không tìm thấy thông tin này trong tài liệu của khoá học.";

const chatSchema = z.object({
    question: z.string().trim().min(1).max(1000),
    history: z.array(z.object({
        role: z.enum(["user", "assistant"]),
        // Bỏ số nguồn cũ như [1], vì câu hỏi mới có danh sách nguồn khác
        content: z.string().transform((s) => s.replace(/\[\d+\]/g, "").slice(0, 2000)),
    })).max(6).default([]), // không gửi history thì coi như []
});

function errorCode(err, timedOut) {
    if (timedOut) return "ai_timeout";
    if (err.status === 429) return "ai_quota";
    return "ai_unavailable";
}

export function chatController(db){
    async function findSource(question, history){
        const prev = history.findLast((m) => m.role == "user")?.content ?? "";
        const vectorQues = await embedQuery(`${prev}\n${question}`.trim())
        const chunks = await searchChunks(db, vectorQues)
        return chunks.filter((c) => c.score >= MIN_SCORE)
    }

    async function chat(req, res){
        const parsed = chatSchema.safeParse(req.body);
        if (!parsed.success) return res.status(400).json({ error: "bad_request" });
        const {question, history} = parsed.data
        

        // KIểm tra câu hỏi có chứa seed phrase hay secret key hay không
        if ([question, ...history.map((m) => m.content)].some(hasSecret)) {
            return res.status(400).json({ error: "sensitive_content" });
        }

        const abort = new AbortController
        let timedOut = false
        const timer = setTimeout(() => {timedOut = true; abort.abort(); }, TIMEOUT_MS)
        res.on("close", () => { clearTimeout(timer); abort.abort();})

        const send = (event) => res.write(JSON.stringify(event) + "\n")

        try{
            const sources = await findSource(question, history);

            res.set({
                "Content-Type": "application/x-ndjson; charset=utf-8",
                "Cache-Control": "no-cache, no-transform",
                "X-Accel-Buffering": "no",
            });
            send({ type: "sources", sources: sources.map(({ content, ...s }, i) => ({ n: i + 1, ...s })) });

            if (sources.length === 0) {
                send({ type: "text", t: NOT_FOUND });
            } else {
                for await (const t of streamAnswer({ sources, history, question, signal: abort.signal })) {
                    send({ type: "text", t });
                }
            }
            send({ type: "done" });
            res.end();
        } catch (err) {
            if (res.destroyed) return; // người dùng đã đóng tab
            console.error("Chat lỗi:", err.status, err.message);
            const error = errorCode(err, timedOut);
            if (!res.headersSent) return res.status(503).json({ error });
            send({ type: "error", error });
            res.end();
        }
    }

    return {chat}
}