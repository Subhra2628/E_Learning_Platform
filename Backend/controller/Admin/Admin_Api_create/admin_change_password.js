const prisma = require("..//..//..//config/prisma");
const bcrypt = require("bcrypt");
const Change_password = async (req, res) => {
    try {
        const adminId = req.admin.adminId;
        const {current_password,new_password,confirm_password } = req.body;
        //validate input field
        if (!current_password || !new_password || !confirm_password)
        {
            return res.status(400).json({success:false,message:"all fields are required"})
        }
        //validation password
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if (!passwordRegex.test(new_password)) {
    return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character"
    });
        }
           if (new_password !== confirm_password) {
      return res.status(400).json({
        success: false,
        message: "New password and confirm password do not match",
      });
    }

        //find admin
        const Find_admin = await prisma.admin.findUnique({
            where:{id:Number(adminId)}
        })
        if (!Find_admin)
        {
            return res.status(404).json({success:false,message:"admin not found"})
        }
        //verify current password
        const verify_password =await bcrypt.compare(current_password, Find_admin.password);
        if (!verify_password)
        {
            return res.status(401).json({success:false,message:"current password not match to your old password"})
        }
        //hash new password
        const hash_password =await bcrypt.hash(new_password, 10);
        //update password
        const update = await prisma.admin.update({
            where: { id: Number(adminId) },
            data: {
            password:hash_password,
            },
        })
        return res.status(200).json({ success: true ,message:"password updated successfully"})
    }
    catch (err)
    {
        return res.status(500).json({success:false,message:"internal server error",error:err.message})
    }
}

module.exports = Change_password;
