import prisma from '../config/db.js';

export const generateCertificate = async (req, res) => {
  try {
    const { courseId } = req.body;
    const userId = req.user.id;

    const enrollment = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId } },
    });

    if (!enrollment || !enrollment.completed) {
      return res.status(400).json({ message: 'Course not completed yet' });
    }

    const certificateId = `CERT-${userId.slice(0, 5)}-${courseId.slice(0, 5)}-${Date.now()}`;
    const certificateUrl = `https://azurelearnstg.blob.core.windows.net/certificates/${certificateId}.pdf`;

    const certificate = await prisma.certificate.create({
      data: {
        userId,
        courseId,
        certificateUrl,
      },
    });

    res.status(201).json(certificate);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserCertificates = async (req, res) => {
  try {
    const certificates = await prisma.certificate.findMany({
      where: { userId: req.user.id },
    });
    res.json(certificates);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
