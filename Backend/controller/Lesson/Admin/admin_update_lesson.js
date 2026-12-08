
const prisma = require("../../../config/prisma");

const Update_Lesson = async (req, res) => {
    try {
        const id = Number(req.params.id);

        const {
            title,
            description,
            videoUrl,
            position,
            courseId
        } = req.body;

        // Validate lesson ID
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

        // Prepare update data
        const updateData = {};

        // Validate title
        if (title !== undefined) {
            if (typeof title !== "string" || !title.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Title cannot be empty"
                });
            }

            updateData.title = title.trim();
        }

        // Validate description
        if (description !== undefined) {
            if (typeof description !== "string") {
                return res.status(400).json({
                    success: false,
                    message: "Invalid description"
                });
            }

            updateData.description = description.trim() || null;
        }

        // Validate video URL
        if (videoUrl !== undefined) {
            if (typeof videoUrl !== "string") {
                return res.status(400).json({
                    success: false,
                    message: "Invalid video URL"
                });
            }

            updateData.videoUrl = videoUrl.trim() || null;
        }

        // Validate position
        if (position !== undefined) {
            const lessonPosition = Number(position);

            if (
                !Number.isInteger(lessonPosition) ||
                lessonPosition <= 0
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid lesson position"
                });
            }

            updateData.position = lessonPosition;
        }

        // Validate course ID
        if (courseId !== undefined) {
            const courseID = Number(courseId);

            if (!Number.isInteger(courseID) || courseID <= 0) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid course ID"
                });
            }

            const ExistCourse = await prisma.course.findUnique({
                where: { id: courseID }
            });

            if (!ExistCourse) {
                return res.status(404).json({
                    success: false,
                    message: "Course not found"
                });
            }

            updateData.courseId = courseID;
        }

        // Prevent empty update
        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No fields provided for update"
            });
        }

        // Update lesson
        const Update = await prisma.lesson.update({
            where: { id },
            data: updateData
        });

        return res.status(200).json({
            success: true,
            message: "Lesson updated successfully",
            lesson: Update
        });

    } catch (error) {
        console.error("Update Lesson Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = Update_Lesson;
