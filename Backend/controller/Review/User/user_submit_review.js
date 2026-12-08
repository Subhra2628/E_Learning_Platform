const prisma = require("../../../config/prisma");

const submitReview = async (req, res) => {
  try {
    // Get data
    const courseId = Number(req.params.courseId);
    const userId = req.user.userId;
    const { rating, comment } = req.body;

    // Validate course ID
    if (!Number.isInteger(courseId) || courseId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid course ID",
      });
    }

    // Validate rating
    const reviewRating = Number(rating);

    if (!Number.isInteger(reviewRating) || reviewRating < 1 || reviewRating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5",
      });
    }

    // Check course
    const course = await prisma.course.findUnique({
      where: { id: courseId },
    });

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    // Check student enrollment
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
        message: "You must be enrolled to review this course",
      });
    }

    // Check existing review
    const existingReview = await prisma.review.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId,
        },
      },
    });

    if (existingReview) {
      return res.status(409).json({
        success: false,
        message: "You have already reviewed this course",
      });
    }

    // Create review
    const review = await prisma.review.create({
      data: {
        userId,
        courseId,
        rating: reviewRating,
        comment: typeof comment === "string" ? comment.trim() || null : null,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Review submitted successfully",
      review,
    });

  } catch (error) {
    console.error("Create Review Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = submitReview;
