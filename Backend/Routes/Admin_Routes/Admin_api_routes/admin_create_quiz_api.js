const express = require("express");
const router = express.Router();

//import admin auth middleware
const authmiddleware = require("..//..//..//Middleware/Admin_Auth_Middleware/admin_middleware");


//import admin quiz controller
//import admin create quiz controller
const create_quiz = require("..//..//..//controller/Quiz/Admin/admin_create_quiz");
//import admin get all quiz
const get_quiz = require("..//..//..//controller/Quiz/Admin/admin_get_quiz");
//import get_quiz_by_id_title
const get_quiz_by_id_title = require("..//..//..//controller/Quiz/Admin/admin_get_quiz_by_id_title");
//import update_quiz by id
const update_quiz = require("..//..//..//controller/Quiz/Admin/admin_update_quiz");
//import delete quiz by id
const delete_quiz = require("..//..//..//controller//Quiz//Admin//admin_delete_quiz.js");

//admin delete quiz by id
router.delete("/delete/quiz/:id", authmiddleware, delete_quiz);
//admin update quiz by id
router.put("/update/quiz/:id", authmiddleware, update_quiz);
//admin get quiz by id
router.get("/get/by/:id", authmiddleware, get_quiz_by_id_title);
//admin get quiz by title
router.get("/get/title", authmiddleware, get_quiz_by_id_title);
//admin create quiz
router.post("/create/quiz", authmiddleware, create_quiz);
//admin get all quiz
router.get("/get/quiz", authmiddleware, get_quiz);
module.exports = router;

