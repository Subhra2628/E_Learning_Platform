const prisma = require("../../../config/prisma");
const bcrypt = require("bcrypt");

const Register = async(req, res)=>
{
    try {
        const { name, email, password } = req.body;

        //check required field
        if (!name || !email || !password)
        {
            return res.status("400").json({
                success: false,
                message:"All Fields Are Required"
            })
        }
        //emial and password validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email))
        {
            return res.status(400).json({success:false,message:"Please Enter A Valid Email Address"})
        }
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

if (!passwordRegex.test(password)) {
    return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character"
    });
}
        //check email already exist or not
        const emailExistence = await prisma.user.findUnique({
            where:
            {
                email:email,
            }
        })
        if (emailExistence)
        {
            return res.status(409).json({ success: false, message: "Email Already Existed" });
        }
        //Hash Password
        const HashedPassword = await bcrypt.hash(password, 10);

        //create new user
        const CreateNewuser = await prisma.user.create({
            data: {
                name,
                email,
                password: HashedPassword,
            }
        });

        //send res
        return res.status(201).json({
            success: true,
            message: "Registration Successful"
        });

    }
    catch (error)
    {
        console.log("Registration Error", error);
        return res.status(500).json({
            success: false,
            message:"Internal Server Error",
        })
    }
}

module.exports =  Register ;
