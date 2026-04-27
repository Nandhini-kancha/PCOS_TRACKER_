import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { 
  saveSymptom, 
  getSymptoms, 
  getSymptomAnalytics,
  deleteSymptom   // ✅ ADD THIS
} from "../controllers/symptomController.js";

const router = express.Router();

router.post("/", protect, saveSymptom);
router.get("/", protect, getSymptoms);
router.get("/analytics", protect, getSymptomAnalytics);

// ✅ ADD THIS ROUTE
router.delete("/:id", protect, deleteSymptom);

export default router;