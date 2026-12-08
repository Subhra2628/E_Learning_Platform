const prisma = require("..//..//..//config/prisma");

const getQuestionsByQuiz = async (req, res) => {
  try {
    const { quizId } = req.params;
    const id = Number(quizId);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid quiz ID",
      });
    }
      //exist or not quiz

    const quiz = await prisma.quiz.findUnique({
      where: { id },
    });

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found",
      });
    }
      //get question

    const questions = await prisma.question.findMany({
      where: { quizId: id },
      include: {
        options: true,
      },
      orderBy: {
        id: "asc",
      },
    });

    return res.status(200).json({
      success: true,
      message: "Questions fetched successfully",
      totalQuestions: questions.length,
      questions,
    });

  } catch (error) {
    console.error("Get Questions Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = getQuestionsByQuiz;
