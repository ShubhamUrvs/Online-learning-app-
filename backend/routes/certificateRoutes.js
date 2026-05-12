import express from 'express';
import { generateCertificate, getUserCertificates } from '../controllers/certificateController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/generate', verifyToken, generateCertificate);
router.get('/', verifyToken, getUserCertificates);

export default router;
