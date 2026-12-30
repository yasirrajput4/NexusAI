import express from "express";
import { protect } from "../middleware/auth.js";
import {
  getThreads,
  getThread,
  createThread,
  updateThread,
  deleteThread,
  deleteAllThreads,
} from "../controllers/threads.js";

const router = express.Router();

// All routes protected
router.use(protect);

// GET /api/threads — get all threads for logged-in user
router.get("/", getThreads);

// GET /api/threads/:id — get single thread with all messages
router.get("/:id", getThread);

// POST /api/threads — create new thread
router.post("/", createThread);

// PATCH /api/threads/:id — update thread title
router.patch("/:id", updateThread);

// DELETE /api/threads/:id — delete a thread
router.delete("/:id", deleteThread);

// DELETE /api/threads — delete all threads for user
router.delete("/", deleteAllThreads);

export default router;
