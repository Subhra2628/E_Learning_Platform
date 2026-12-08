
const prisma = require("../../..//config/prisma");

const createOption = async (req, res) => {
  try {
    const { questionId, options } = req.body;

    const id = Number(questionId);

    // Validate question ID
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid question ID",
      });
    }

    // Validate options
    if (!Array.isArray(options) || options.length < 2) {
      return res.status(400).json({
        message: "At least two options required",
      });
    }

    // Check question exists
    const question = await prisma.question.findUnique({
      where: { id },
    });

    if (!question) {
      return res.status(404).json({
        message: "Question not found",
      });
    }

    // Check exactly one correct answer
    const correct = options.filter((opt) => opt.isCorrect === true);

    if (correct.length !== 1) {
      return res.status(400).json({
        message: "Exactly one correct option required",
      });
    }

    // Save options
    const result = await prisma.quizoption.createMany({
      data: options.map((opt) => ({
        optionText: opt.optionText.trim(),
        isCorrect: opt.isCorrect,
        questionId: id,
      })),
    });

    return res.status(201).json({
      success: true,
      message: "Options created successfully",
      totalOptions: result.count,
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports = createOption;
