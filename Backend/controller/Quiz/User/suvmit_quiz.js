const prisma = require("../../../config/prisma");

const submitQuiz = async (req, res) => {
  try {
    const attemptId = Number(req.params.attemptId);
    const userId = req.user.userId;
    const { answers } = req.body;

    // Validate attempt ID
    if (!Number.isInteger(attemptId) || attemptId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid attempt ID",
      });
    }

    // Validate answers
    if (!Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Answers are required",
      });
    }

    // Find student's quiz attempt
    const attempt = await prisma.quizAttempt.findFirst({
      where: {
        id: attemptId,
        userId,
      },
    });

    if (!attempt) {
      return res.status(404).json({
        success: false,
        message: "Quiz attempt not found",
      });
    }

    if (attempt.submittedAt) {
      return res.status(400).json({
        success: false,
        message: "Quiz already submitted",
      });
    }

    // Get all questions and their correct options
    const questions = await prisma.question.findMany({
      where: {
        quizId: attempt.quizId,
      },
      include: {
        options: true,
      },
    });

    if (questions.length === 0) {
      return res.status(400).json({
        success: false,
        message: "This quiz has no questions",
      });
    }

    // Check that each submitted answer belongs to this quiz
    const questionMap = new Map(
      questions.map((question) => [question.id, question])
    );

    const answeredQuestionIds = new Set();

    let totalScore = 0;

    const studentAnswers = [];

    for (const answer of answers) {
      const questionId = Number(answer.questionId);
      const selectedOptionId = Number(answer.selectedOptionId);

      if (
        !Number.isInteger(questionId) ||
        !Number.isInteger(selectedOptionId)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid question or option ID",
        });
      }

      if (answeredQuestionIds.has(questionId)) {
        return res.status(400).json({
          success: false,
          message: "Duplicate question answer",
        });
      }

      answeredQuestionIds.add(questionId);

      const question = questionMap.get(questionId);

      if (!question) {
        return res.status(400).json({
          success: false,
          message: "Question does not belong to this quiz",
        });
      }

      const selectedOption = question.options.find(
        (option) => option.id === selectedOptionId
      );

      if (!selectedOption) {
        return res.status(400).json({
          success: false,
          message: "Selected option does not belong to this question",
        });
      }

      const isCorrect = selectedOption.isCorrect;

      if (isCorrect) {
        totalScore += question.marks;
      }

      studentAnswers.push({
        attemptId,
        questionId,
        selectedOptionId,
        isCorrect,
      });
    }

    // Save answers and submit attempt together
    await prisma.$transaction([
      prisma.studentAnswer.createMany({
        data: studentAnswers,
      }),

      prisma.quizAttempt.update({
        where: { id: attemptId },
        data: {
          score: totalScore,
          submittedAt: new Date(),
        },
      }),
    ]);

    return res.status(200).json({
      success: true,
      message: "Quiz submitted successfully",
      totalScore,
      totalQuestions: questions.length,
      answeredQuestions: studentAnswers.length,
    });

  } catch (error) {
    console.error("Submit Quiz Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = submitQuiz;
