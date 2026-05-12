import prisma from '../config/db.js';

export const updateProgress = async (req, res) => {
  try {
    const { courseId, lessonId, isCompleted } = req.body;
    const userId = req.user.id;

    const progress = await prisma.progress.upsert({
      where: { userId_lessonId: { userId, lessonId } },
      update: { isCompleted, lastWatched: new Date() },
      create: { userId, courseId, lessonId, isCompleted },
    });

    // Recalculate course percentage
    const totalLessons = await prisma.lesson.count({ where: { courseId } });
    const completedLessons = await prisma.progress.count({
      where: { userId, courseId, isCompleted: true },
    });

    const percentage = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;

    await prisma.enrollment.update({
      where: { userId_courseId: { userId, courseId } },
      data: {
        progressPercentage: percentage,
        completed: percentage === 100,
      },
    });

    res.json({ progress, percentage });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCourseProgress = async (req, res) => {
  try {
    const { courseId } = req.params;
    const progress = await prisma.progress.findMany({
      where: { userId: req.user.id, courseId },
    });
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
