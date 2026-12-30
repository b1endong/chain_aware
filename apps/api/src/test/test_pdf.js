import { readFile} from "node:fs/promises";
import { readPdf } from "../rag/pdf.js";

const { title, chunks } = await readPdf(await readFile("content\\knowledge\\pdf\\cam-nang-nhan-dien-lua-dao.pdf"));

console.log(title, chunks)