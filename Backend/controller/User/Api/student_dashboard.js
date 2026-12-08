const prisma = require("../../../config/prisma");

const getStudentDashboard = async (req, res) => {
  try {
    const userId = req.user.userId;

    // Get enrollment statistics
    const totalEnrollments = await prisma.enrollment.count({
      where: { userId },
    });

    const activeEnrollments = await prisma.enrollment.count({
      where: {
        userId,
        status: "ACTIVE",
      },
    });

    // Get quiz attempt statistics
    const totalQuizAttempts = await prisma.quizAttempt.count({
      where: { userId },
    });

    const submittedAttempts = await prisma.quizAttempt.findMany({
      where: {
        userId,
        submittedAt: { not: null },
      },
      select: {
        score: true,
      },
    });

    const averageScore =
      submittedAttempts.length > 0
        ? submittedAttempts.reduce(
            (total, attempt) => total + attempt.score,
            0
          ) / submittedAttempts.length
        : 0;

    // Get recent enrolled courses
    const recentCourses = await prisma.enrollment.findMany({
      where: { userId },
      include: {
        course: {
          select: {
            id: true,
            title: true,
            thumbnail: true,
          },
        },
      },
      orderBy: {
        enrolledAt: "desc",
      },
      take: 5,
    });

    // Get recent quiz attempts
    const recentQuizAttempts = await prisma.quizAttempt.findMany({
      where: { userId },
      include: {
        quiz: {
          select: {
            id: true,
            title: true,
          },
        },
      },
      orderBy: {
        startedAt: "desc",
      },
      take: 5,
    });

    return res.status(200).json({
      success: true,
      message: "Student dashboard fetched successfully",
      dashboard: {
        totalEnrollments,
        activeEnrollments,
        totalQuizAttempts,
        averageScore: Number(averageScore.toFixed(2)),
        recentCourses,
        recentQuizAttempts,
      },
    });

  } catch (error) {
    console.error("Student Dashboard Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = getStudentDashboard;
