const express = require("express");
const router = express.Router();

//import user middleware
const userauth = require("..//..//..//Middleware/User_Auth_Middleware/auth_middleware");

//import course enrollment by user
const User_course_enrollment = require("..//..//..//controller/Enrollment/User/get_course_enroll");

//import create enrollcourse
const enroll_new=require("..//..//..//controller/Enrollment/User/create_enroll");


//user get enrollment course
router.get("/enrollment/course", userauth, User_course_enrollment);
//create enroll
router.post("/enrollment/course/:courseId", userauth, enroll_new);

module.exports = router;

