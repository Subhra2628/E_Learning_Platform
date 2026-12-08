const express = require("express");
const router = express.Router();

//import user middleware
const userauth = require("..//..//..//Middleware/User_Auth_Middleware/auth_middleware");

//import user get enrollment courses lesson
const Enrollment_lesson = require("..//..//..//controller/Lesson/User/getEnrolled_Course_Lessons");
//import user get lesson by courseid
const Lesson_by_courseid=require("..//..//..//controller/Lesson/User/get_all_lesson");


//user get enrollment course's lesson
router.get("/lesson/enrollment/:courseId", userauth, Enrollment_lesson);

//user get all lesons by courseid
router.get("/lessons/course/:courseId",Lesson_by_courseid);

module.exports = router;
