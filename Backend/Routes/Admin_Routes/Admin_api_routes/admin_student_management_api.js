
const express = require("express");
const router = express.Router();

const authMiddleware = require("../../../Middleware/Admin_Auth_Middleware/admin_middleware");

const get_all_student=require("..//..//..//controller/User/Admin/get_all_student");
const Get_single_student = require("..//..//..//controller/User/Admin/get_single_student");
// Get all students
router.get("/admin/students", authMiddleware, get_all_student);

// Get individual student
router.get("/admin/student/:id", authMiddleware, Get_single_student);

module.exports = router;
