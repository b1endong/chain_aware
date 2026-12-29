import { readFile} from "node:fs/promises";
import { readPdf } from "../rag/pdf.js";

const { title, chunks } = await readPdf(await readFile("content\\knowledge\\pdf\\cam-nang-nhan-dien-lua-dao.pdf"));

for (const c of chunks) {
    console.log(`--- ${c.heading} (trang ${c.page}) ---`);
    console.log(c.content);
}