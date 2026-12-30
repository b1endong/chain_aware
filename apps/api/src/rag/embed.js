import {GoogleGenAI} from "@google/genai"

if (!process.env.GEMINI_API_KEY) throw new Error("GEMINI_API_KEY environment variable is not set");

const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});
const DIMENSIONS = 768
const BATCH_SIZE = 50
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));


// Embedding một đoạn text
async function embedText(text){
    const res = await ai.models.embedContent({
        model: "gemini-embedding-2",
        contents: text.map((t) => ({ parts: [{text: t}] })),
        config: { outputDimensionality: DIMENSIONS }
    });

    const vectors = res.embeddings.map((e) => e.values)
    if (vectors.length != text.length || vectors.some((v) => v.length !== DIMENSIONS)){
        throw new Error (`There are ${text.length} text, but only ${vectors.length} vectors`)
    }

    return vectors;
}


// Embedding toàn bộ chunks, thử nếu chạm hạn mức thì chờ
export async function embedDocs(title, chunks) {
  const texts = chunks.map((c) => `title: ${title || "none"} | text: ${c.heading}\n${c.content}`);
  const vectors = [];

  for (let i = 0; i < texts.length; i += BATCH_SIZE) {
    const batch = texts.slice(i, i + BATCH_SIZE);
    for (let attempt = 1; ; attempt++) {
      try {
        vectors.push(...(await embedText(batch)));
        break;
      } catch (err) {
        if (err.status !== 429 || attempt === 3) throw err;
        console.log("  Chạm hạn mức Gemini, chờ 60 giây...");
        await sleep(60_000);
      }
    }
  }
  return vectors;
}

// Biến question của người thành embedding
export async function embedQuery(question) {
    const [vector] = await embedText([`task: search result | query: ${question}`])
    return vector
}
