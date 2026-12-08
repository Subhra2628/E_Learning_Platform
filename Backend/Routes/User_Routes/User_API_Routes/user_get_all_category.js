const express = require("express");
const router = express.Router();


//import user get all categories
const all_categories=require("..//..//..//controller/Category/User/get_all_category");
//import user search category
const search_category=require("..//..//..//controller/Category/User//search_category");


//user search category by name
router.get("/category/search",search_category);
//user get all categories api
router.get("/all/categories",all_categories);
module.exports=router;

