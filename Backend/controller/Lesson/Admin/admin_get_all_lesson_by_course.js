
const prisma = require("../../../config/prisma");

const Get_all_lesson_by_course = async (req, res) => {
    try {
        const { id } = req.params;
        const courseId = Number(id);
console.log("Route params:", req.params);
console.log("Original ID:", id);
console.log("Converted course ID:", courseId);
console.log("Is integer:", Number.isInteger(courseId));
        // Validate course ID
        if (!Number.isInteger(courseId) || courseId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid course ID"
            });
        }

        // Check whether course exists
        const Exist = await prisma.course.findUnique({
            where: {
                id: courseId
            }
        });

        if (!Exist) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        // Find lessons belonging to this course
        const find_lesson = await prisma.lesson.findMany({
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
            lessons: find_lesson
        });

    } catch (error) {
        console.error("Get Lessons Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = Get_all_lesson_by_course;
