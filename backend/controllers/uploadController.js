import multer from 'multer';
import { uploadToBlob } from '../services/blobStorageService.js';

const storage = multer.memoryStorage();
const upload = multer({ storage });

export const uploadImage = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const url = await uploadToBlob(req.file, 'thumbnails');
    res.json({ url });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const uploadPdf = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const url = await uploadToBlob(req.file, 'pdfs');
    res.json({ url });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const uploadProfile = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const url = await uploadToBlob(req.file, 'profiles');
    res.json({ url });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { upload };
