const prisma = require("../../../config/prisma")
const getUserprofile = async (req, res) => {
    try {
        //get user id from auth middleware
        const userId = req.user.userId;

        //find user in database
        const findUser = await prisma.user.findUnique({
            where: {
                id:userId,
            },
             select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
        })
        //valid or not
            if(!findUser)
            {
               return res.status(404).json({success:false, message:"user not found"})
            }
        //profile fetch
        return res.status(200).json({success:true,message:"profile fetch successfully",findUser})
    }
    catch (error)
    {
        res.status(500).json({success:false,message:"internal server error",error})
    }
}
module.exports = getUserprofile;
