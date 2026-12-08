const prisma = require("..//..//..//config/prisma");

const Get_category_by_id = async (req, res) => {
    try {
        const { id } = req.params;
        //show category
        const get_category=await prisma.category.findMany(
            {
                where:{id:Number(id)},
            }
        )
        if (!get_category)
        {
            return res.status(404).json({success:false,message:"category not found"})
        }
        return res.status(200)
            .json({ success: true, message: "Category fetch successfully", get_category })
    }
    catch (error)
    {
        return res.status(500).json({ success: false, message: "internal server error",error:error.message })

    }
}
module.exports = Get_category_by_id;
