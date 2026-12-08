const express = require("express");
const router = express.Router();
//import admin middleware
const authmiddleware = require("..//..//..//Middleware/Admin_Auth_Middleware/admin_middleware");

//import admin create lesson
const create_lesson = require("..//..//..//controller/Lesson/Admin/admin_create_lesson");
//import admin find lesson by courseId
const get_lesson_by_courseId = require("..//..//..//controller/Lesson/Admin/admin_get_all_lesson_by_course");
//import admin get lesson by lesson id
const get_lesson_by_id = require("..//..//..//controller/Lesson/Admin/admin_get_lesson_by_id");
//import update_lesson
const update_lesson = require("..//..//..//controller/Lesson/Admin/admin_update_lesson");
//import delete_lesson
const delete_lesson = require("..//..//..//controller/Lesson/Admin/admin_delete_lesson");

//admin lesson api
//admin delete lesson
router.delete("/delete/lesson", authmiddleware, delete_lesson);
//admin update lesson
router.put("/update/lesson/:id", authmiddleware, update_lesson);
//admin get lesson by lesson id
router.get("/find/lessonById/:id", authmiddleware, get_lesson_by_id);
//admin find lesson
router.get("/find/lesson/:id", authmiddleware, get_lesson_by_courseId);
//admin create lesson api
router.post("/create/lesson", authmiddleware, create_lesson);


module.exports = router;
