const prisma = require("../../../config/prisma");

const Get_by_Name_Id_Price = async (req, res) => {
    try {
        const { id, name, price } = req.query;
        //validate id
        if (id && (isNaN(Number(id)) || Number(id) <= 0))
        {
            return res.status(400).json({ succes: false, message: "id must be a number" })
        }
        //validate name
        if (name && typeof name !== "string")
        {
            res.status(400).json({success:false,message:"name must be string"})
        }
        //validate price
        if (price && (isNaN(Number(price)) || Number(price) < 0))
        {
            res.status(400).json({success:false,message:"price must be number"})
        }
        //find course
        const Find_course = await prisma.course.findFirst({
              where: {
    AND: [
      ...(id ? [{ id: Number(id) }] : []),
      ...(name ? [{ title: { contains: name } }] : []),
      ...(price ? [{ price: Number(price) }] : [])
    ]
  },
  include: {
    category: {
      select: {
        id: true,
        name: true
      }
    },
    admin: {
      select: {
        id: true,
        name: true
      }
    },
    lessons: true,
    reviews: true
  }
        })
        if (!Find_course)
        {
            return res.status(404).json({success:false,messgae:"course not found"})
        }
         return res.status(200).json({
      success: true,
      message: "Course fetched successfully",
      Find_course
    });

  } catch (error) {
    console.error("Get Course By ID Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
    }
}
module.exports = Get_by_Name_Id_Price;
