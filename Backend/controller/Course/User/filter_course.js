const prisma = require("../../..//config/prisma");

const filterCoursesByPrice = async (req, res) => {
  try {
    const { minPrice, maxPrice } = req.query;

    // Validate price values
    const min = Number(minPrice);
    const max = Number(maxPrice);

    if (
      minPrice === undefined ||
      maxPrice === undefined ||
      !Number.isFinite(min) ||
      !Number.isFinite(max) ||
      min < 0 ||
      max < 0 ||
      min > max
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid minimum and maximum prices",
      });
    }

    // Filter courses by price range
    const courses = await prisma.course.findMany({
      where: {
        price: {
          gte: min,
          lte: max,
        },
      },
      include: {
        category: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return res.status(200).json({
      success: true,
      message: "Courses filtered successfully",
      totalCourses: courses.length,
      courses,
    });
  } catch (error) {
    console.error("Filter Courses By Price Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = filterCoursesByPrice;
