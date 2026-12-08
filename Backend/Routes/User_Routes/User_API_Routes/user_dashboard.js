const express = require("express");
const router = express.Router();

//import user auth middleware
const authuser = require("..//..//..//Middleware/User_Auth_Middleware/auth_middleware");

//import student dashboard
const Dashboard = require("..//..//..//controller/User/Api/student_dashboard");


//dashboard api
router.get("/dashboard", authuser, Dashboard);

module.exports = router;
