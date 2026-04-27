import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { saveCycle, getCycle, getPrediction, getUpcomingEvents, getReminders } from '../controllers/cycleController.js';


const router = express.Router();

// Save/update cycle
router.post('/', protect, saveCycle);

// Get cycle history
router.get('/', protect, getCycle);
router.get('/prediction', protect, getPrediction);
router.get('/upcoming', protect, getUpcomingEvents);
router.get('/reminders', protect, getReminders);

export default router;