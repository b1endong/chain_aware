// Cùng nội dung với apps/api/src/rag/secrets.js. Kiểm tra ngay ở trình duyệt để bí mật không rời khỏi máy;
// server vẫn kiểm tra lại vì có thể gọi thẳng API mà không qua giao diện này.
import { wordlists } from "ethers";

// true = đoạn chữ có vẻ chứa private key hoặc seed phrase
export function hasSecret(text) {
    const normalized = text.normalize("NFKC").toLowerCase();

    // Private key: 64 ký tự hex, có hoặc không có 0x
    if (/\b(0x)?[0-9a-f]{64}\b/.test(normalized)) return true;

    // Seed phrase: 8 từ liền nhau đều thuộc danh sách BIP-39
    let run = 0;
    for (const word of normalized.match(/\p{L}+/gu) ?? []) {
        run = wordlists.en.getWordIndex(word) >= 0 ? run + 1 : 0;
        if (run === 8) return true;
    }
    return false;
}