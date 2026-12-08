const prisma = require("../../..//config/prisma");

const getCoursesByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const id = Number(categoryId);

    // Validate category ID
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID",
      });
    }

    // Check whether category exists
    const category = await prisma.category.findUnique({
      where: { id },
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    // Fetch courses belonging to this category
    const courses = await prisma.course.findMany({
      where: {
        categoryId: id,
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
      message: "Category courses fetched successfully",
      category: category.name,
      totalCourses: courses.length,
      courses,
    });

  } catch (error) {
    console.error("Get Courses By Category Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = getCoursesByCategory;
