const prisma = require("../../../config/prisma");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const Login = async (req, res) => {
    try {
        const { email, password } = req.body;

        //valid email and password
        if (!email || !password)
        {
            return res.status(400).json({success:false, message:"Email or Password are not vaild"})
        }

        //find user by email
        const findUser = await prisma.user.findUnique({
            where: { email }
        });
        if (!findUser)
        {
            return res.status(401).json({ success: false, message: "User Not Found" });
        }


        //compare passeord with stored hashed password
        const ispassword = await bcrypt.compare(password, findUser.password);

        //password validation
        if (!ispassword)
        {
           return res.status(401).json({ success: false, message: "Password Not Valid" });

        }

        //Generate JWT Access Token
        const generateAccessToken = jwt.sign(
            {
            userId: findUser.id,
        },
            process.env.JWT_ACCESS_SECRET,

            {expiresIn:"2m"}
        )

        //Generate Refresh token
        const generateRefreshToken = jwt.sign(
            { userId:findUser.id },
            process.env.JWT_REFRESH_SECRET,
            {expiresIn:"7d"}
        )


        //store refresh token in cookie
        res.cookie("refreshToken", generateRefreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000
});

        //send login details with access token
        return res.status(201).json({success:true, message:"Log In Successful",generateAccessToken, user: {
        id: findUser.id,
        name: findUser.name,
        email: findUser.email
        }
        })

    }
    catch (error)
    {
        console.log("Log in failed",error)
        return res.status(500).json({ message: "Internal Server Error", error });
    }
}
module.exports = Login;
