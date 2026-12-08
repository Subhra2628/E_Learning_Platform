const prisma = require("..//..//..//config/prisma");

const searchCourses = async (req, res) => {
  try {
    const { keyword } = req.query;

    // Validate keyword
    if (!keyword || !keyword.trim()) {
      return res.status(400).json({
        success: false,
        message: "Search keyword is required",
      });
    }

    const courses = await prisma.course.findMany({
      where: {
        OR: [
          {
            title: {
              contains: keyword.trim(),
            },
          },
          {
            description: {
              contains: keyword.trim(),
            },
          },
        ],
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
      message: "Courses fetched successfully",
      courses,
    });

  } catch (error) {
    console.error("Search Courses Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = searchCourses;
