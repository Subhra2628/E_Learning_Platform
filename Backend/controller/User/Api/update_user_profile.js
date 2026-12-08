const prisma = require("../../../config/prisma");

const UpdateProfile = async (req, res) => {
    try {

        const userId = req.user.userId;
        //get updated data from frontend
        const { name, email } = req.body;
        //check at least one field is provided
        if (name===undefined && email===undefined)
        {
          return res.status(400).json({success:false,message:"please provide name or email"})
        }
        //check wheather another user uses same email
        if (!email === undefined) {
            const emailExist = await prisma.user.findUnique({
                where: {
                    email,
                }
            })

            if (emailExist && emailExist.id !== userId) {
                return res.status(409).json({ success: false, message: "user not find" })
            }
        }
        //update
        const update = await prisma.user.update({
            where: { id: userId },
            data: {
                ...(name !== undefined && { name }),
        ...(email !== undefined && { email }),

            },
            select: {
                id: true,
                name: true,
                email: true,

            }
        })
        return res.status(200).json({success:true, message:"Profile updated successfully",update})
    }
    catch (error)
    {
        res.status(500).json({success:false, message:"internal server error",error:error.message})
    }
}
module.exports = UpdateProfile;
