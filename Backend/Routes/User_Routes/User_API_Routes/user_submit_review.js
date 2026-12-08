const express = require("express");
const router = express.Router();

//import user auth middleware
const authmiddleware = require("..//..//..//Middleware/User_Auth_Middleware/auth_middleware");

//import user submit review
const Submit = require("..//..//..//controller/Review/User/user_submit_review");

//import get all review by all
const Get_review = require("..//..//..//controller/Review/User/get_review");

//import logged in Get_User_reviews
const Get_user_review = require("..//..//..//controller/Review/User//user_get_all_reviews");
//import submit overall review
const user_send_review=require("..//..//..//controller/Review/User/user_send_all_review");
//submit review routes
router.post("/submit/review/:courseId", authmiddleware, Submit);


router.get("/get/review/:courseId", Get_review);

//logged in user get all reviews
router.get("/get/allreviews", authmiddleware, Get_user_review);

//user send overall review
router.post("/send/all",user_send_review);

module.exports = router;

