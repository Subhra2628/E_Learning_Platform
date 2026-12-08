const express = require("express");
const router = express.Router();

//importmiddleware
const authmiddleware = require("../../../Middleware/User_Auth_Middleware/auth_middleware");

//import profile route
const Profile_Routes = require("../../../controller/User//Api/profile");

//import update profile
const Updateprofile = require("../../../controller/User//Api/update_user_profile");





//profile
router.get("/user_profile", authmiddleware, Profile_Routes);
//update profile
router.post("/update_user_profile",authmiddleware, Updateprofile);
module.exports = router;
