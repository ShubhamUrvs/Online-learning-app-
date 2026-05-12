import prisma from '../config/db.js';

export const getAllCourses = async (req, res) => {
  try {
    const { category, difficulty, search } = req.query;
    const courses = await prisma.course.findMany({
      where: {
        category: category || undefined,
        difficulty: difficulty || undefined,
        title: search ? { contains: search, mode: 'insensitive' } : undefined,
      },
      include: { instructor: { select: { fullName: true } } },
    });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCourseById = async (req, res) => {
  try {
    const course = await prisma.course.findUnique({
      where: { id: req.params.id },
      include: {
        instructor: { select: { fullName: true, profileImage: true } },
        lessons: { orderBy: { order: 'asc' } },
      },
    });
    if (!course) return res.status(404).json({ message: 'Course not found' });
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createCourse = async (req, res) => {
  try {
    const { title, description, category, difficulty, thumbnail, duration } = req.body;
    const course = await prisma.course.create({
      data: {
        title,
        description,
        category,
        difficulty,
        thumbnail,
        duration,
        instructorId: req.user.id,
      },
    });
    res.status(201).json(course);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateCourse = async (req, res) => {
  try {
    const course = await prisma.course.update({
      where: { id: req.params.id },
      data: req.body,
    });
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteCourse = async (req, res) => {
  try {
    await prisma.course.delete({ where: { id: req.params.id } });
    res.json({ message: 'Course deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
