const express = require("express");
const router = express.Router();

//import admin middleware
const authMiddleware = require("../../../Middleware/Admin_Auth_Middleware/admin_middleware");

//import admin category controller
//import admin category create
const Create_category = require("../../../controller/Category/Admin/admin_create_category");
//import admin get all categories
const Get_All_category = require("../../../controller/Category/Admin/admin_get_all_category");
//import admin get category by id
const get_category_by_id = require("../../../controller/Category/Admin/admin_get_category_by_id");
//update category
const Update_category = require("../../../controller/Category/Admin/admin_update_category");
//delete category
const Delete_category = require("../../../controller/Category/Admin/admin_delete_category");

//admin category api
//admin delete category
router.delete("/category_delete/:id", authMiddleware, Delete_category);
//admin update category
router.put("/category_update/:id", authMiddleware, Update_category);
//admin get category by id
router.get("/category/:id", authMiddleware, get_category_by_id);
//create category api
router.post("/admin_create_category",authMiddleware, Create_category);
//get all categories
router.get("/admin_get_all_category", authMiddleware, Get_All_category);
module.exports = router;


