const express = require("express");
const router = express.Router();

//import admin middleware
const authmiddleware = require("..//..//..//Middleware/Admin_Auth_Middleware/admin_middleware");

//import admin question controller
//import admin question create
const Create_question = require("..//..//..//controller/Questions/Admin/admin_add_question");
//import admin get question by quiz
const Get_question_by_quiz = require("..//..//..//controller/Questions/Admin/admin_get_question_by_quiz");
//import get question by id
const Get_question_by_id = require("..//..//..//controller/Questions/Admin/admin_get_question_by_id");

//admin get question by id
router.get("/question/:id", authmiddleware, Get_question_by_id);
//admin get question by quizid
router.get("/:quizId/questions", authmiddleware, Get_question_by_quiz);
//admin create question
router.post("/add/question", authmiddleware, Create_question);



module.exports = router;
