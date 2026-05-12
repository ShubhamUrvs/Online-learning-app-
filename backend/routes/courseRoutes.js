import express from 'express';
import {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
} from '../controllers/courseController.js';
import { verifyToken, verifyRole } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getAllCourses);
router.get('/:id', getCourseById);
router.post('/', verifyToken, verifyRole(['INSTRUCTOR', 'ADMIN']), createCourse);
router.put('/:id', verifyToken, verifyRole(['INSTRUCTOR', 'ADMIN']), updateCourse);
router.delete('/:id', verifyToken, verifyRole(['ADMIN']), deleteCourse);

export default router;
