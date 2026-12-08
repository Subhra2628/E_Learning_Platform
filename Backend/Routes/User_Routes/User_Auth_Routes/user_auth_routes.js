const express = require("express");
const router = express.Router();

const register_User  = require("../../../controller/User//Authentication/register");
const login_User = require("../../../controller/User//Authentication/login");
const authMiddleware=require("../../../Middleware/User_Auth_Middleware/auth_middleware")
//change password
const change_password = require("../../../controller/User//Authentication/user_change_password");

//import refresh token
const refresh_tkn=require("..//..//..//Middleware/User_Auth_Middleware/refresh_token");



//register new student
router.post("/User_register", register_User);
//login
router.post("/UserLogin", login_User);
//change password
router.post("/User_change_password", authMiddleware, change_password);
//refresh token
router.post("/refresh-token",refresh_tkn);
module.exports = router;
