const prisma = require("..//..//..//config/prisma");

const getQuizzes = async (req, res) => {
  try {
    const quizzes = await prisma.quiz.findMany({
      include: {
        course: {
          select: {
            id: true,
            title: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      success: true,
      message: "Quizzes fetched successfully",
      totalQuizzes: quizzes.length,
      quizzes,
    });

  } catch (error) {
    console.error("Get Quizzes Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = getQuizzes ;
