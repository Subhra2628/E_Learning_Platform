const prisma = require("..//..//..//config/prisma");
const Create_course = async (req, res) => {
    try {
        const { title, description, price, thumbnail, categoryId } = req.body;

        //validate required field
        if (typeof title !== "string" || !title.trim() ||
            typeof description !== "string" || !description.trim() ||
            categoryId === undefined) {
            return res.status(400).json({
                success: false, message: "all fields are required"
            })
        }
            //validate price
            if (!Number.isFinite(price) || price<0)
            {
                return res.status(400).json({ success: false, message: "price must be greater than 0 and number" })

        }
        //check wheather category exist or not
        const Exist_category = await prisma.category.findUnique({
            where: {
                id:Number(categoryId),
            }
        })
        if (!Exist_category)
        {
            return res.status(404).json({success:false, message:"category not found"})
        }
        //create course
        const create_course = await prisma.course.create({
            data: {
                 title: title.trim(),
        description: description.trim(),
        price: price,
                thumbnail: thumbnail || null,
         categoryId: Number(categoryId),
    adminId: req.admin.adminId
            }
        })

    return res.status(201).json({
      success: true,
      message: "Course created successfully",
        course: create_course
    });

    }
    catch (error) {
    console.error("Create Course Error:", error);

    return res.status(500).json({
      success: false,
        message: "Internal server error",
      error:error.message
    });
    }
}
module.exports = Create_course;
