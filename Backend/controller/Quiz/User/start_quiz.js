const prisma = require("../../../config/prisma");

const startQuiz = async (req, res) => {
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

    // Check student's enrollment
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

    // Check for an unfinished attempt
    const existingAttempt = await prisma.quizAttempt.findFirst({
      where: {
        userId,
        quizId,
        submittedAt: null,
      },
    });

    if (existingAttempt) {
      return res.status(200).json({
        success: true,
        message: "You already have an active quiz attempt",
        attempt: existingAttempt,
      });
    }

    // Create a new quiz attempt
    const attempt = await prisma.quizAttempt.create({
      data: {
        userId,
        quizId,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Quiz started successfully",
      attempt,
    });

  } catch (error) {
    console.error("Start Quiz Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = startQuiz;
