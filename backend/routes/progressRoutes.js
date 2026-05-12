import express from 'express';
import { updateProgress, getCourseProgress } from '../controllers/progressController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/update', verifyToken, updateProgress);
router.get('/:courseId', verifyToken, getCourseProgress);

export default router;
