const express = require("express");
const router = express.Router();

//import user auth middleware
const authmiddleware = require("..//..//..//Middleware/User_Auth_Middleware/auth_middleware");

//import user can see all quiz
const Get_all_quiz_user = require("..//..//..//controller/Quiz/User/show_all_quiz_user");
//import get quiz by userid through specific course which is user enrolled
const Get_quiz_by_userid = require("..//..//..//controller/Quiz/User/get_enrolled_quiz_by_userId_courseId");
//import user start quiz and attempt
const Start_quiz = require("..//..//..//controller/Quiz/User/start_quiz");
//import submit quiz
const Submit_quiz = require("..//..//..//controller/Quiz/User/suvmit_quiz");
//import get quiz result
const Quiz_Result = require("..//..//..//controller/Quiz/User/get_quiz_result");

//user get quiz result
router.get("/result/:attemptId",authmiddleware,Quiz_Result)
//user submit quiz
router.post("/submit/:attemptId",authmiddleware,Submit_quiz);
//user start quiz and attempt
router.post("/start/quiz/:quizId", authmiddleware, Start_quiz);
//user get quiz by userid through specific course which is user enrolled
router.get("/get/quiz/user/:quizId", authmiddleware, Get_quiz_by_userid);
//user get all quizzes
router.get("/get/all/quiz/user",authmiddleware, Get_all_quiz_user);


module.exports = router;

