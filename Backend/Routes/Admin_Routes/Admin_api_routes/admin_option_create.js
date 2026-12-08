const express = require("express");
const router = express.Router();

//import admin auth middleware
const authmiddleware = require("..//..//..//Middleware/Admin_Auth_Middleware/admin_middleware");


//import admin options controller
//import admin add options
const add_option = require("..//..//..//controller/Quiz_option//Admin/admin_create_option");
//import admin get option by questionid
const get_option = require("..//..//..//controller/Quiz_option/Admin/admin_get_option _by_question");

//admin get options by question id
router.get("/get/:questionid/option", authmiddleware, get_option);
//admin create option routes
router.post("/add/option", authmiddleware, add_option);

module.exports = router;

