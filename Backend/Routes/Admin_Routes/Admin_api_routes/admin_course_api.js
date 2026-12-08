const express = require("express");
const router = express.Router();

//import admin middleware
const authMiddleware = require("../../../Middleware/Admin_Auth_Middleware/admin_middleware");

//import admin course controller
//import admin course create
const Create_course = require("..//..//..//controller/Course/Admin/admin_create_course");
//import admin get all course
const Get_all_course = require("..//..//..//controller/Course/Admin/admin_view_all_course");
//import admin find course by id,name,price
const Get_Name_id_price = require("..//..//..//controller/Course/Admin/admin_view_course_by_id_name_price");
//import admin Update_course
const update_course = require("..//..//..//controller/Course/Admin/admin_update_course");
//import admin Delete_course
const delete_course = require("..//..//..//controller/Course/Admin/admin_delete_course");
//admin course api

//admin delete course by id
router.delete("/delete/course/:id", authMiddleware, delete_course);
//admin update course by id
router.put("/update/course/:id", authMiddleware, update_course);
//admin create course api
router.post("/create_course", authMiddleware, Create_course);
//admin get all course
router.get("/get_all_course", authMiddleware, Get_all_course);
//admin get course by id, name, price
router.get("/search/course",authMiddleware,Get_Name_id_price)
module.exports = router;
