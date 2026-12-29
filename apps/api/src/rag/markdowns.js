export function parseFormatter(text) {
    const match = text.match(/^---\n([\s\S]*?)\n---\n/);
    if (!match) return { frontmatter: {}, body: text };
    // console.log("Frontmatter:", match[0]);
    const meta = {};
    for (const line of match[1].split('\n')) {
        const i = line.indexOf(':');
        if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
    return { meta, body: text.slice(match[0].length).trim() };    
}

export function chunkMarkdown(body, {level = 2, skip = []} = {}) {
    const chunks = [];
    let heading = "Giới thiệu";
    let lines = [];
    let inCode = false;

    function flush() {
        const content = lines.join("\n").trim();
        if (content && !skip.includes(heading)) chunks.push({ heading, content });
        lines = [];
    }

    for (const line of body.split("\n")){
        if (line.startsWith("```")) inCode = !inCode;
        const match = inCode ? null : line.match(/^(#{1,3}) (.+)$/)

        if (match && match[1].length == 1) continue; // bỏ qua H1
        if (match && match[1].length <= level) {
            flush();
            heading = match[2].trim();
        } else {
            lines.push(line);
        }

    }
    flush();
    return chunks;
}
