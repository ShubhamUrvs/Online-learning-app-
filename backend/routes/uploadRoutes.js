import express from 'express';
import { uploadImage, uploadPdf, uploadProfile, upload } from '../controllers/uploadController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/image', verifyToken, upload.single('file'), uploadImage);
router.post('/pdf', verifyToken, upload.single('file'), uploadPdf);
router.post('/profile', verifyToken, upload.single('file'), uploadProfile);

export default router;
