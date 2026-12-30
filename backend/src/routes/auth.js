import express from "express";
import { protect } from "../middleware/auth.js";
import { register, login, getMe } from "../controllers/auth.js";

const router = express.Router();

// POST /api/auth/register
router.post("/register", register);

// POST /api/auth/login
router.post("/login", login);

// GET /api/auth/me — verify token and return user
router.get("/me", protect, getMe);

export default router;
