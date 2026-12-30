import pg from "pg";
import { embedQuery } from "../rag/embed.js";
import { searchChunks } from "../rag/store.js";

const question = "Làm sao để học tốt web3";
const db = new pg.Pool({ connectionString: process.env.DATABASE_URL });
try {
    const vectorQuestion = await embedQuery(question)
    const rows = await searchChunks(db, vectorQuestion);
    console.log(question);
    for (const r of rows) {
        console.log(`${r.score.toFixed(3)} | ${r.source_type} | ${r.title} | ${r.content} > ${r.heading}${r.page ? ` (trang ${r.page})` : ""}`);
    }
} finally {
    await db.end();
}   