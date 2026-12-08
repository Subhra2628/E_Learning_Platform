
const prisma = require("../../../config/prisma");

const Update_quiz = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, courseId } = req.body;

    const quizId = Number(id);

    // 1. Validate quiz ID
    if (!Number.isInteger(quizId) || quizId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid quiz ID",
      });
    }

    // 2. Check whether quiz exists
    const exist = await prisma.quiz.findUnique({
      where: { id: quizId },
    });

    if (!exist) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found",
      });
    }

    // 3. Validate title
    if (title !== undefined) {
      if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
          success: false,
          message: "Quiz title cannot be empty",
        });
      }
    }

    // 4. Validate description
    if (description !== undefined) {
      if (
        description !== null &&
        typeof description !== "string"
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid description",
        });
      }
    }

    // 5. Validate course ID
    let newCourseId;

    if (courseId !== undefined) {
      newCourseId = Number(courseId);

      if (!Number.isInteger(newCourseId) || newCourseId <= 0) {
        return res.status(400).json({
          success: false,
          message: "Invalid course ID",
        });
      }

      // Check whether course exists
      const courseExist = await prisma.course.findUnique({
        where: { id: newCourseId },
      });

      if (!courseExist) {
        return res.status(404).json({
          success: false,
          message: "Course not found",
        });
      }
    }

    // 6. Prepare update data
    const updateData = {};

    if (title !== undefined) {
      updateData.title = title.trim();
    }

    if (description !== undefined) {
      updateData.description = description;
    }

    if (courseId !== undefined) {
      updateData.courseId = newCourseId;
    }

    // 7. Update quiz
    const updatedQuiz = await prisma.quiz.update({
      where: { id: quizId },
      data: updateData,
    });

    return res.status(200).json({
      success: true,
      message: "Quiz updated successfully",
      quiz: updatedQuiz,
    });

  } catch (error) {
    console.error("Update Quiz Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = Update_quiz;
