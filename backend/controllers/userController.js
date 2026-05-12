import prisma from '../config/db.js';

export const getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, fullName: true, email: true, role: true, createdAt: true },
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;
    const user = await prisma.user.update({
      where: { id: req.params.id },
      data: { role },
    });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserAnalytics = async (req, res) => {
  try {
    const userId = req.user.id;
    const enrollments = await prisma.enrollment.findMany({
      where: { userId },
      include: { course: true },
    });

    const completedCourses = enrollments.filter(e => e.completed).length;
    const totalProgress = enrollments.reduce((acc, curr) => acc + curr.progressPercentage, 0);
    const averageProgress = enrollments.length > 0 ? totalProgress / enrollments.length : 0;

    res.json({
      totalEnrollments: enrollments.length,
      completedCourses,
      averageProgress,
      recentEnrollments: enrollments.slice(0, 5),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
