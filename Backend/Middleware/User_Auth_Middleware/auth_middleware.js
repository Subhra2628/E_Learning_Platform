const jwt=require("jsonwebtoken")

const VerifyToken = async (req, res,next) => {
    try {
        //get token form request header
        const authheaders = req.headers.authorization;

        //check token is available or not
        if (!authheaders || !authheaders.startsWith("Bearer"))
        {
            return res.status(401).json({
                success:false,message:"Access Denied Token Required"
            })
        }
        //extract token
        const token = authheaders.split(" ")[1];

        //verify token
        const verifyToken = jwt.verify(
            token,
            process.env.JWT_ACCESS_SECRET
        )
        //stores verified token
        req.user = verifyToken;
        //continue to next middleware
        next();

    }
    catch (error)
    {
        return res.status(401).json({success:false, message:"Invalid or Expired Token",error: {
    name: error.name,
    message: error.message
}})
    }
}

module.exports = VerifyToken;
