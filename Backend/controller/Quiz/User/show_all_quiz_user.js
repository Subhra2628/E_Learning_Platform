const prisma = require("..//..//..//config/prisma");

const Get_all_quiz = async (req, res) => {
    try {
        const showAll = await prisma.quiz.findMany({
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
        })
        return res.status(200).json({ success: true, message: "all quizzes are fetched", totalquizes: showAll.length, showAll })

    }
    catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
}
module.exports = Get_all_quiz;

