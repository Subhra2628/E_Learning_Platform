const prisma = require("..//..//..//config/prisma");

const getQuizById = async (req, res) => {
  try {
    const quizId = Number(req.params.quizId);
    const userId = req.user.userId;

    // Validate quiz ID
    if (!Number.isInteger(quizId) || quizId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid quiz ID",
      });
    }

    // Check whether quiz exists
    const quiz = await prisma.quiz.findUnique({
      where: { id: quizId },
    });

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found",
      });
    }

    // Check student's enrollment in the quiz's course
    const enrollment = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId: quiz.courseId,
        },
      },
    });

    if (!enrollment || enrollment.status !== "ACTIVE") {
      return res.status(403).json({
        success: false,
        message: "You are not enrolled in this course",
      });
    }

    // Fetch quiz with questions and options
    const quizDetails = await prisma.quiz.findUnique({
      where: { id: quizId },
      include: {
        course: {
          select: {
            id: true,
            title: true,
          },
        },
        questions: {
          orderBy: { id: "asc" },
          include: {
            options: {
              select: {
                id: true,
                optionText: true,
              },
            },
          },
        },
      },
    });

    return res.status(200).json({
      success: true,
      message: "Quiz fetched successfully",
      quiz: quizDetails,
    });

  } catch (error) {
    console.error("Get Quiz Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = getQuizById;
