
const prisma = require("../../../config/prisma");

const Get_all_students = async (req, res) => {
    try {
        const students = await prisma.user.findMany({
            select: {
                id: true,
                name: true,
                email: true,
                createdAt: true,
                _count: {
                    select: {
                        enrollments: true,
                        reviews: true,
                        quizAttempts: true
                    }
                }
            },
            orderBy: {
                createdAt: "desc"
            }
        });

        return res.status(200).json({
            success: true,
            message: "Students fetched successfully",
            totalStudents: students.length,
            students
        });

    } catch (error) {
        console.error("Get All Students Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = Get_all_students;
