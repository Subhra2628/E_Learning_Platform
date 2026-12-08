
const prisma = require("../../../config/prisma");

const Get_lesson_By_id = async (req, res) => {
    try {
        const id = Number(req.params.id);

        // Validate lesson ID
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid lesson ID"
            });
        }

        // Find lesson by ID
        const lesson = await prisma.lesson.findUnique({
            where: {
                id: id
            },
            include: {
                course: {
                    select: {
                        id: true,
                        title: true
                    }
                }
            }
        });

        // Check lesson existence
        if (!lesson) {
            return res.status(404).json({
                success: false,
                message: "Lesson not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Lesson fetched successfully",
            lesson
        });

    } catch (error) {
        console.error("Get Lesson By ID Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = Get_lesson_By_id;
