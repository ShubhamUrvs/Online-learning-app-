import express from 'express';
import { getAllUsers, updateUserRole, getUserAnalytics } from '../controllers/userController.js';
import { verifyToken, verifyRole } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', verifyToken, verifyRole(['ADMIN']), getAllUsers);
router.put('/:id/role', verifyToken, verifyRole(['ADMIN']), updateUserRole);
router.get('/analytics', verifyToken, getUserAnalytics);

export default router;
