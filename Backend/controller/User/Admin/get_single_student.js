
const prisma = require("../../../config/prisma");

const Get_single_student = async (req, res) => {
    try {
        const studentId = Number(req.params.id);

        if (!Number.isInteger(studentId) || studentId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid student ID"
            });
        }

        const student = await prisma.user.findUnique({
            where: {
                id: studentId
            },
            select: {
                id: true,
                name: true,
                email: true,
                createdAt: true,
                updatedAt: true,

                enrollments: {
                    include: {
                        course: {
                            select: {
                                id: true,
                                title: true,
                                price: true
                            }
                        }
                    }
                },

                reviews: {
                    include: {
                        course: {
                            select: {
                                id: true,
                                title: true
                            }
                        }
                    }
                },

                _count: {
                    select: {
                        enrollments: true,
                        reviews: true,
                        quizAttempts: true
                    }
                }
            }
        });

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Student fetched successfully",
            student
        });

    } catch (error) {
        console.error("Get Single Student Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = Get_single_student;
