import express from "express";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import pg from "pg";
import { fileURLToPath } from "node:url";
import { authRouter } from "./routes/auth.js"
import { walletRouter } from "./routes/wallet.js";
import { learnerRouter } from "./routes/learner.js";
import { adminRouter } from "./routes/admin.js";
import { chatRouter } from "./routes/chat.js";

if (!process.env.DATABASE_URL) {
  throw new Error("Thiếu DATABASE_URL trong .env");
}

const db = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

const app = express();
app.set("trust proxy", 1); // khi deploy sau đúng 1 lớp proxy
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      connectSrc: ["'self'", "https:", "wss:"],   // RPC, WalletConnect
      imgSrc: ["'self'", "data:", "blob:", "https:"],
      frameSrc: ["'self'", "https:"],
    },
  },
}));
app.use(cookieParser());

const MINUTE = 60 * 1000;
const tooMany = { error: "too_many_requests" };
app.use("/api", rateLimit({ windowMs: 15 * MINUTE, limit: 600, message: tooMany }));
app.use("/api/auth/login", rateLimit({ windowMs: 15 * MINUTE, limit: 10, skipSuccessfulRequests: true, message: tooMany }));
app.use("/api/auth/register", rateLimit({ windowMs: 60 * MINUTE, limit: 20, message: tooMany }));

// Tài liệu gốc của chatbot, để link nguồn mở được đúng file. Mọi thứ trong thư mục này đều công khai
const knowledge = fileURLToPath(new URL("../../../content/knowledge", import.meta.url));
app.use("/api/knowledge", express.static(knowledge));

app.use(express.json());
app.use("/api", authRouter(db), walletRouter(db), learnerRouter(db), adminRouter(db), chatRouter(db));

const dist = fileURLToPath(new URL("../../web/dist", import.meta.url));
app.use(express.static(dist));
app.get(/^(?!\/api).*/, (_req, res) => res.sendFile("index.html", { root: dist }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
