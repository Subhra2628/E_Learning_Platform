
const prisma = require("../../../config/prisma");

const enrollCourse = async (req, res) => {
    try {
        // Get course ID from URL
        const { courseId } = req.params;

        // Get logged-in user ID from authentication middleware
        const userId = req.user.userId;

        const id = Number(courseId);

        // Validate course ID
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid course ID",
            });
        }

        // Check whether course exists
        const course = await prisma.course.findUnique({
            where: { id },
        });

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found",
            });
        }

        // Check existing enrollment
        const existingEnrollment = await prisma.enrollment.findUnique({
            where: {
                userId_courseId: {
                    userId,
                    courseId: id,
                },
            },
        });

        // If already enrolled, return existing enrollment
        if (existingEnrollment) {
            return res.status(200).json({
                success: true,
                message: "You are already enrolled",
                enrollment: existingEnrollment,
            });
        }

        // Create new enrollment
        const enrollment = await prisma.enrollment.create({
            data: {
                userId,
                courseId: id,
            },
        });

        return res.status(201).json({
            success: true,
            message: "Course enrollment successful",
            enrollment,
        });

    } catch (error) {
        console.error("Enroll Course Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

module.exports = enrollCourse;
