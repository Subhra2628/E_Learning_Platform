const prisma = require("../../../config/prisma");

const getEnrolledCourseLessons = async (req, res) => {
  try {
    const courseId = Number(req.params.courseId);
    const userId = req.user.userId;

    if (!Number.isInteger(courseId) || courseId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid course ID",
      });
    }

    // Check whether the student is enrolled
    const enrollment = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId,
        },
      },
    });

    if (!enrollment || enrollment.status !== "ACTIVE") {
      return res.status(403).json({
        success: false,
        message: "You are not enrolled in this course",
      });
    }

    // Fetch course lessons
    const lessons = await prisma.lesson.findMany({
      where: {
        courseId,
      },
      orderBy: {
        position: "asc",
      },
    });

    return res.status(200).json({
      success: true,
      message: "Course lessons fetched successfully",
      totalLessons: lessons.length,
      lessons,
    });
  } catch (error) {
    console.error("Get Enrolled Course Lessons Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = getEnrolledCourseLessons;
