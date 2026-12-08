const express =require("express");
const router = express.Router();

//import admin login route
const Admin_login = require("..//..//..//controller/Admin/Admin_auth/admin_login");





//admin login routes
router.post("/Admin_loginn", Admin_login);

module.exports = router;
