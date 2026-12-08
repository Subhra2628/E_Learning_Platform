const prisma = require("..//..//..//config/prisma");

const Get_all_category = async (req, res) => {
    try {
        const categories = await prisma.category.findMany({
            orderBy: {
                createdAt:"desc"
            },
        })
        return res.status(200).json({success:true,message:"category fetch successfully",categories})
    }
    catch (error)
    {
        return res.status(500).json({success:false,message:"internal server error",error:error.message})
    }
}
module.exports = Get_all_category;
