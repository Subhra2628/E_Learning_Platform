
const prisma = require("../../../config/prisma");

const Get_all_lessons_by_course = async (req, res) => {
    try {
        const courseId = Number(req.params.courseId);

        // Validate course ID
        if (!Number.isInteger(courseId) || courseId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid course ID"
            });
        }

        // Check whether course exists
        const course = await prisma.course.findUnique({
            where: {
                id: courseId
            }
        });

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        // Fetch all lessons belonging to this course
        const lessons = await prisma.lesson.findMany({
            where: {
                courseId: courseId
            },
            orderBy: {
                position: "asc"
            }
        });

        return res.status(200).json({
            success: true,
            message: "Lessons fetched successfully",
            totalLessons: lessons.length,
            lessons
        });

    } catch (error) {
        console.error("Get All Lessons Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = Get_all_lessons_by_course;
