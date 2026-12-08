
const express = require("express");
const router = express.Router();

//import user auth middleware
const authuser = require("..//..//..//Middleware/User_Auth_Middleware/auth_middleware");


//import user to show course
const Get_user_course = require("..//..//..//controller/Course//User/get_all_course");
//import Get_user_course_by_id
const Get_user_course_by_id = require("..//..//..//controller/Course/User/get_course_by_id");
//import student get his enrolled courses
const Get_user_enrolled_course = require("..//..//..//controller/Course/User/user_get_enroll_course");
//import user search courses by title , description
const Search_course=require("..//..//..//controller/Course/User/search_course");
//import filter course
const Filter_course=require("..//..//..//controller/Course/User/filter_course");
//import courses by categoryId
const Get_course_by_category_id=require("..//..//..//controller/Course/User/get_course_by_category");



//user get courses by category id
router.get("/courses/category/:categoryId",Get_course_by_category_id);
//user get enrolled courses
router.get("/course/enroll", authuser, Get_user_enrolled_course);
//user get course by id
router.get("/course/get/:id", Get_user_course_by_id);
//user get all course
router.get("/course/all", Get_user_course);
//user search course
router.get("/course/search",Search_course);
//user filter course
router.get("/course/filter",Filter_course);

module.exports = router;

