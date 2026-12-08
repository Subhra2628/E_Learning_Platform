const prisma = require("../..//..//config/prisma");
const Get_Quiz_By_Id_title = async (req, res) => {
    try {
        const { id } = req.params;
        const { title } = req.query;

        let quiz;
        //search id
        if (id) {
            const quizId = Number(id);

            if (!Number.isInteger(quizId) || quizId <= 0) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid quiz ID",
                });
            }
            quiz = await prisma.quiz.findUnique({
                where: { id: quizId },
                include: {
                    course: {
                        select: { id: true, title: true },
                    },
                    questions: {
                        include: { options: true },
                    },
                },

            })
        }
                // Search by title
    else if (title) {
      if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
          success: false,
          message: "Invalid quiz title",
        });
      }

      quiz = await prisma.quiz.findFirst({
        where: {
          title: {
            equals: title.trim(),
          },
        },
        include: {
          course: {
            select: { id: true, title: true },
          },
          questions: {
            include: { options: true },
          },
        },
      });
    }

    else {
      return res.status(400).json({
        success: false,
        message: "Please provide quiz ID or title",
      });
    }

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found",
      });
    }

    return res.status(200).json({
      success: true,
      quiz,
    });


    }
    catch (error) {
    console.error("Get Quiz Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }

}
module.exports = Get_Quiz_By_Id_title;
