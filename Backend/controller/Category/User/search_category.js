const prisma = require("../../../config/prisma");

const Search_category_by_name = async (req, res) => {
  try {
    const { name } = req.query;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category name is required",
      });
    }

    const categories = await prisma.category.findMany({
      where: {
        name: {
          contains: name.trim(),
          mode: "insensitive",
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      success: true,
      message: "Categories searched successfully",
      totalCategories: categories.length,
      categories,
    });

  } catch (error) {
    console.error("Search Category Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = Search_category_by_name;
