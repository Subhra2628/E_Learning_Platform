const prisma = require("../../../config/prisma");

const getMyReviews = async (req, res) => {
  try {
    // Get logged-in user ID from JWT
    const userId = req.user.userId;

    // Fetch all reviews submitted by this user
    const reviews = await prisma.review.findMany({
      where: {
        userId,
      },
      include: {
        course: {
          select: {
            id: true,
            title: true,
            thumbnail: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      success: true,
      message: "Your reviews fetched successfully",
      totalReviews: reviews.length,
      reviews,
    });

  } catch (error) {
    console.error("Get My Reviews Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = getMyReviews;
