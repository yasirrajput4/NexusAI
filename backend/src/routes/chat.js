import express from "express";
import { protect } from "../middleware/auth.js";
import { chat } from "../controllers/chat.js";

const router = express.Router();

router.use(protect);

// POST /api/chat — send message, get AI response, save to DB
router.post("/", chat);

export default router;
