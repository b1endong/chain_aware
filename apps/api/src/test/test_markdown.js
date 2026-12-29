import {parseFormatter, chunkMarkdown} from "../rag/markdowns.js";
import fs from "fs";

const md = fs.readFileSync("content\\knowledge\\md\\address-poisoning.md", "utf-8");

console.log(parseFormatter(md));
console.log(chunkMarkdown(md, {level: 3}));