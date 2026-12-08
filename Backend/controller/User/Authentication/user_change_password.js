const prisma = require("..//..//..//config/prisma");
const bcrypt = require("bcrypt");

const ChangePassword = async (req, res) =>
{
    try{
    const userId = req.user.userId;
    //get password from forntend
    const { currentPassword, newPassword } = req.body;
    //validate required field
    if (!currentPassword || !newPassword) {
        return res.status(400).json({ success: false, message: "both field required" })
    }
    //find user in database
    const findUser = await prisma.user.findUnique({
        where: { id: userId },
    })
    if (!findUser) {
     return res.status(404).json({ success: false, message: "user not find" })
    }
    //verify current password
    const verifypassword = await bcrypt.compare(currentPassword, findUser.password);
    if (!verifypassword) {
        return res.status(401).json({ success: false, message: "password not match" })
    }
    //validate new password
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(newPassword)) {
        return res.status(400).json({
            success: false,
            message: "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character"
        });
    }
    //hash new password
    const hashNewpassword = await bcrypt.hash(newPassword, 10);
    //update password in database
    const updateDatabase = await prisma.user.update({
        where: {
            id: userId
        },
        data: {
            password: hashNewpassword
        },
    })
    return res.status(200).json({ success: true, message: "password update successfully" })
}
catch (error) {
    res.status(500).json({
        success: false, message:
            "internal server error", error: error.message
    })
    }
}
module.exports = ChangePassword;
