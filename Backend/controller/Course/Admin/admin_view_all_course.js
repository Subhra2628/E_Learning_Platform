const prisma = require("..//..//..//config/prisma");

const Get_all_course = async (req, res) => {
    try {
        const All_course = await prisma.course.findMany({
            include: {
                category: {
                    select: {
                        id: true,
                        name:true
                    }
                },
                admin: {
                    select: {
                        id: true,
                        name:true
}
                }
            },
            orderBy: {
                createdAt:"desc"
            },
        })
        return res.status(200).json({success:true,message:"Course fetch successfully",All_course})
    }
    catch (error)
    {
        return res.status(500).json({success:false,message:"internal server error",error:error.message})
    }
}
module.exports = Get_all_course;
