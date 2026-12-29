import {getDocumentProxy, getMeta} from "unpdf"

async function readLines(pdf, page){
    const {items} = await (await pdf.getPage(page)).getTextContent();
    const lines = [];
    let text = ""
    let size = 0
    let y = 0

    // với mỗi item lấy ra text, size, y, page, sau đó nối các item thành một line
    // Nếu item có hasEOL thì kết thúc line, lưu line vào lines, reset text, size, y
    for (const item of items){
        if (item.str.trim()){
            size = Math.max(size, Math.round(item.height * 10) / 10)
            y = item.transform[5]
        }

        text += item.str
        if (item.hasEOL) {
            if (text.trim()) 
                lines.push({text: text.trim(), size, y, page})
            text = ""
            size = 0    
        }
    }
    if (text.trim()) lines.push({text: text.trim(), size, y, page})
    return lines;
}

function dropHeaderFooter(pages){
    // Nếu chỉ có 1 trang thì không cần drop header/footer
    if (pages.length < 2) return pages;
    // Thay thế số trang bằng # để so sánh
    const normalize = (line) => line.text.replace(/\d+/g, '#')

    for (const pick of [Math.max, Math.min]){
        const edges = pages.map((lines) => {
            const y = pick(...lines.map((l) => l.y))
            return lines.find((l) => l.y == y)
        })

        if (new Set(edges.map(normalize)).size == 1) {
            pages = pages.map((lines, i) => lines.filter((l) => l.y != edges[i].y))
        }
    }
    return pages;
}

function continues(prev, line){
    // Để xác định xem 2 line có liên tục hay không, ta cần
    // - so sánh y của line hiện tại với y của line trước đó (gần nhau)
    // - so sánh size của line hiện tại với size của line trước đó (cùng cỡ chữ)
    // - dòng mới thường bắt đầu bằng chữ thường 
    const closeEnough = prev.y - line.y < 1.65 * line.size;
    const sameSize = prev.size == line.size;
    const startsWithLower = /^\p{Ll}/u.test(line.text);
    return closeEnough && sameSize && startsWithLower;
}

export async function readPdf(bytes){
    const pdf = await getDocumentProxy(new Uint8Array(bytes));
    const {info} = await getMeta(pdf);
    let pages = [];

    for (let i = 1; i <= pdf.numPages; i++){
        pages.push(await readLines(pdf, i));
    }
    // console.log(pages)
    if (pages.every((lines) => lines.length === 0))
        throw new Error("Không đọc được nội dung PDF, kiểm tra lại file");

    const lines = dropHeaderFooter(pages).flat();
    // Cỡ chữ lớn nhất là title, cỡ chữ lớn thứ 2 là heading, các cỡ chữ còn lại là body
    // console.log(lines)
    const [titleSize, headingSize] = [...new Set(lines.map((l) => l.size))].sort((a, b) => b - a);
    
    const chunks = []
    let current = { heading: "Giới thiệu", page: 1, content: "" };
    let prev = null;

    for (const line of lines) {
        if (line.size === titleSize) {
        // bỏ qua, tên tài liệu lấy từ metadata
        } else if (line.size === headingSize) {
        if (prev?.size === headingSize) {
            current.heading += " " + line.text; // tiêu đề dài bị xuống dòng
        } else {
            chunks.push(current);
            current = { heading: line.text, page: line.page, content: "" };
        }
        } else {
        const separator = prev && continues(prev, line) ? " " : "\n";
        current.content += separator + line.text;
        }
        prev = line;
    }
    chunks.push(current);

    return {
        title: info.Title?.trim(),
        chunks: chunks
        .map((c) => ({ ...c, content: c.content.trim() }))
        .filter((c) => c.content),
    };
}

