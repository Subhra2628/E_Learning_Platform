
const prisma = require("../../../config/prisma");

const Create_Lesson = async (req, res) => {
    try {
        const {
            title,
            description,
            videoUrl,
            position,
            courseId
        } = req.body;

        // Validate required fields
        if (
            typeof title !== "string" ||
            !title.trim() ||
            courseId === undefined ||
            position === undefined
        ) {
            return res.status(400).json({
                success: false,
                message: "Title, courseId and position are required"
            });
        }

        const courseID = Number(courseId);
        const lessonPosition = Number(position);

        // Validate numeric values
        if (
            !Number.isInteger(courseID) ||
            courseID <= 0 ||
            !Number.isInteger(lessonPosition) ||
            lessonPosition <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid courseId or position"
            });
        }

        // Check whether course exists
        const Exist = await prisma.course.findUnique({
            where: {
                id: courseID
            }
        });

        if (!Exist) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        // Create lesson
        const Create = await prisma.lesson.create({
            data: {
                title: title.trim(),
                description: description || null,
                videoUrl: videoUrl || null,
                position: lessonPosition,
                courseId: courseID
            }
        });

        return res.status(201).json({
            success: true,
            message: "Lesson created successfully",
            lesson: Create
        });

    } catch (error) {
        console.error("Create Lesson Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = Create_Lesson;
