
const jwt = require("jsonwebtoken");

const Admin_middleware = (req, res, next) => {
    try {
        const headers = req.headers.authorization;

        // Check whether token exists
        if (!headers || !headers.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Token required"
            });
        }

        // Extract token
        const token = headers.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Invalid token format"
            });
        }

        // Verify token
        const verify_Token = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.admin = verify_Token;

        next();

    } catch (error) {
        console.error("Admin authentication error:", error.message);

        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
};

module.exports = Admin_middleware;
