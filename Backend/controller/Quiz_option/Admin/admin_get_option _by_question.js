const prisma = require("..//..//..//config/prisma");

const getOptionsByQuestion = async (req, res) => {
  try {
    const { questionId } = req.params;
    const id = Number(questionId);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid question ID",
      });
    }

    const question = await prisma.question.findUnique({
      where: { id },
      include: {
        options: true,
      },
    });

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Options fetched successfully",
      options: question.options,
    });
  } catch (error) {
    console.error("Get Options Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = getOptionsByQuestion;
