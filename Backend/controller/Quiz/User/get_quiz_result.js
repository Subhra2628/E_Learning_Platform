const prisma = require("../../../config/prisma");

const getQuizResult = async (req, res) => {
  try {
    const attemptId = Number(req.params.attemptId);
    const userId = req.user.userId;

    // Validate attempt ID
    if (!Number.isInteger(attemptId) || attemptId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid attempt ID",
      });
    }

    // Find student's quiz attempt
    const result = await prisma.quizAttempt.findFirst({
      where: {
        id: attemptId,
        userId,
      },
      include: {
        quiz: {
          select: {
            id: true,
            title: true,
            description: true,
          },
        },
        answers: {
          include: {
            question: {
              select: {
                id: true,
                questionText: true,
                marks: true,
              },
            },
            selectedOption: {
              select: {
                id: true,
                optionText: true,
              },
            },
          },
        },
      },
    });

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Quiz result not found",
      });
    }

    if (!result.submittedAt) {
      return res.status(400).json({
        success: false,
        message: "Quiz has not been submitted yet",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Quiz result fetched successfully",
      result,
    });

  } catch (error) {
    console.error("Get Quiz Result Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = getQuizResult;
