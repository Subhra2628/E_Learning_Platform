const prisma = require("../../../config/prisma");

const get_course_enroll = async (req, res) => {
    try {
        const userId = req.user.userId;

        const enrollments = await prisma.enrollment.findMany({
            where: {
                userId: userId
            },
            include: {
                course: true
            }
        });

        return res.status(200).json({
            success: true,
            enrollments
        });

    } catch (error) {
        console.error("Get Enrolled Courses Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = get_course_enroll;
