
const prisma = require("../../../config/prisma");

const Delete_quiz = async (req, res) => {
  try {
    const { id } = req.params;
    const quizId = Number(id);

    // 1. Validate quiz ID
    if (!Number.isInteger(quizId) || quizId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid quiz ID",
      });
    }

    // 2. Check whether quiz exists
    const exist = await prisma.quiz.findUnique({
      where: { id: quizId },
    });

    if (!exist) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found",
      });
    }

    // 3. Delete quiz
    await prisma.quiz.delete({
      where: { id: quizId },
    });

    // 4. Send response
    return res.status(200).json({
      success: true,
      message: "Quiz deleted successfully",
    });

  } catch (err) {
    console.error("Delete Quiz Error:", err);

    // Foreign key constraint error
    if (err.code === "P2003") {
      return res.status(409).json({
        success: false,
        message: "Cannot delete this quiz because related records exist",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = Delete_quiz;
