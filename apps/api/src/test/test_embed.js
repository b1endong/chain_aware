import { readPdf } from "../rag/pdf.js";
import { readFile} from "node:fs/promises";
import {parseFormatter, chunkMarkdown} from "../rag/markdowns.js";
import fs from 'fs'
import { embedDocs } from "../rag/embed.js";

const pdf = await readFile("..\\..\\content\\knowledge\\pdf\\cam-nang-nhan-dien-lua-dao.pdf")
const md = fs.readFileSync("..\\..\\content\\knowledge\\md\\address-poisoning.md", "utf-8");

const { meta, body } = parseFormatter(md);
const textmd = chunkMarkdown(body, {level: 2, skip: ["Giới thiệu"]})
const textpdf = await readPdf(pdf)
//const vectors = await embedDocs(meta.title, textmd);
const vectors = await embedDocs(textpdf.title, textpdf.chunks);
console.log("Số chunk:", textmd.length, "| số vector:", vectors.length, "| số chiều:", vectors[0].length);

