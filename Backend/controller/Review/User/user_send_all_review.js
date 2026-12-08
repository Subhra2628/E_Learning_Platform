
const prisma = require("../../../config/prisma");

const submitWebsiteReview = async (req, res) => {
  try {
    const { name, rating, comment } = req.body;

    // Validate name
    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name is required",
      });
    }

    // Validate rating
    const reviewRating = Number(rating);

    if (
      !Number.isInteger(reviewRating) ||
      reviewRating < 1 ||
      reviewRating > 5
    ) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5",
      });
    }

    // Validate comment
    if (typeof comment !== "string" || !comment.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide your feedback",
      });
    }

    if (comment.trim().length > 1000) {
      return res.status(400).json({
        success: false,
        message: "Feedback cannot exceed 1000 characters",
      });
    }

    // Create website review
    const review = await prisma.websiteReview.create({
      data: {
        name: name.trim(),
        rating: reviewRating,
        comment: comment.trim(),
      },
    });

    return res.status(201).json({
      success: true,
      message: "Thank you for your feedback!",
      review,
    });

  } catch (error) {
    console.error("Submit Website Review Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = submitWebsiteReview;
