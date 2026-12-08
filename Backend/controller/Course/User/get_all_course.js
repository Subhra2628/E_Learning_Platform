const prisma = require("..//..//..//config/prisma");
const Get_all_course = async (req, res) => {
    try {
        const courses = await prisma.course.findMany({
  include: {
    category: {
      select: {
        id: true,
        name: true,
      },
    },
  },
  orderBy: {
    createdAt: "desc",
  },
        });
          return res.status(200).json({
      success: true,
      message: "Courses fetched successfully",
      totalCourses: courses.length,
      courses,
    });
  } catch (error) {
    console.error("Get All Courses Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
    }
}
module.exports = Get_all_course;
