import { Router } from "express"
import rateLimit from "express-rate-limit";
import { chatController } from "../controllers/chat.js"
import { requireAuth } from "../middleware/auth.js";

const MINUTE = 60 * 1000;

// Đếm theo tài khoản, nên phải đặt sau requireAuth()
const limitPerUser = (windowMs, limit) => rateLimit({
    windowMs,
    limit,
    keyGenerator: (req) => req.user.id,
    message: { error: "too_many_requests" },
});

export function chatRouter(db) {
    const r = Router();
    const c = chatController(db);

    r.post("/chat", requireAuth(), limitPerUser(MINUTE, 5), limitPerUser(24 * 60 * MINUTE, 50), c.chat);

    return r;
}