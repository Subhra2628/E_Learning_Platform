const prisma = require("..//..//..//config/prisma");
const bcrypt = require("bcrypt");
const jwt =require("jsonwebtoken");
const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        //validate field
        if (!email || !password)
        {
            return res.status(400).json({ succes: false, message: "all fields are required" })

        }
        //find admin by email
        const findAdmin = await prisma.admin.findUnique({
            where: {
                email

            },
        })
        if (!findAdmin)
        {
            return res.status(404).json({success:false,message:"Admin Not Found"})
        }
        //compare password
        const ispassword = await bcrypt.compare(password, findAdmin.password);
        if (!ispassword)
        {
            return res.status(400).json({success:false,message:"Email or Password Incorrect"})
        }

        //generate JWT
        const token = jwt.sign(
            {
                adminId: findAdmin.id,

            },
            process.env.JWT_SECRET,
            {expiresIn:"2d"}
        )
       return res.status(200).json({success:true, message:"Log in successfull",token})
    }
    catch (error)
    {
       return res.status(500).json({ success: false, message: "internal server error", error: error.message })

    }

}
module.exports = adminLogin;
