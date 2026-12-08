const prisma = require("..//..//..//config/prisma");

const createQuestion = async (req, res) => {
  try {
    const { questionText, marks, quizId } = req.body;

    const id = Number(quizId);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid quiz ID",
      });
    }

    if (typeof questionText !== "string" || !questionText.trim()) {
      return res.status(400).json({
        success: false,
        message: "Question text is required",
      });
    }

    const questionMarks = marks === undefined ? 1 : Number(marks);

    if (!Number.isInteger(questionMarks) || questionMarks <= 0) {
      return res.status(400).json({
        success: false,
        message: "Marks must be a positive integer",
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

    const question = await prisma.question.create({
      data: {
        questionText: questionText.trim(),
        marks: questionMarks,
        quizId: id,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Question created successfully",
      question,
    });

  } catch (error) {
    console.error("Create Question Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = createQuestion;
