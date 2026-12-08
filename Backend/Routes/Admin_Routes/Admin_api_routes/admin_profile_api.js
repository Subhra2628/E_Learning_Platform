const express = require("express");
const router = express.Router();
//import authmiddleware
const authmiddleware = require("..//..//..//Middleware/Admin_Auth_Middleware/admin_middleware");

//import admin_profile
const Admin_profile = require("..//..//..//controller/Admin/Admin_Api_create/get_admin_profile");
//import admin_update_profile
const Update_admin_profile = require("..//..//..//controller/Admin/Admin_Api_create/admin_profile_update");
//import admin password_change
const Change_admin_password = require("..//..//..//controller/Admin/Admin_Api_create/admin_change_password");

//admin profile api
//admin profile show
router.get("/admin/profile", authmiddleware, Admin_profile);
//admin update profile
router.put("/admin/update_profile", authmiddleware, Update_admin_profile);
//admin_password_change
router.put("/admin/password/change", authmiddleware, Change_admin_password);

module.exports = router;
