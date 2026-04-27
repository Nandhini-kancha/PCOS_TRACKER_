import express from "express";
import { saveProgress, getProgress } from "../controllers/exerciseController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/progress", protect, saveProgress);
router.get("/progress", protect, getProgress);

export default router;
