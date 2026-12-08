
const prisma = require("../../../config/prisma");

const Delete_Lesson = async (req, res) => {
    try {
        // Validate lesson ID
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid lesson ID"
            });
        }

        // Check whether lesson exists
        const Exist = await prisma.lesson.findUnique({
            where: { id }
        });

        if (!Exist) {
            return res.status(404).json({
                success: false,
                message: "Lesson not found"
            });
        }

        // Delete lesson
        const Delete = await prisma.lesson.delete({
            where: { id }
        });

        return res.status(200).json({
            success: true,
            message: "Lesson deleted successfully",
            lesson: Delete
        });

    } catch (error) {
        console.error("Delete Lesson Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = Delete_Lesson;
