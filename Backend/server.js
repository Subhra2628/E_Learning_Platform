
// 1. Load environment variables
require("dotenv").config();

//import cookie parser
const cookieParser = require("cookie-parser");

// 2. Import Express
const express = require("express");
const cors = require("cors");

//import user_auth routes
const user_register = require("./Routes/User_Routes/User_Auth_Routes/user_auth_routes");

//import user routes
const User_API = require("./Routes/User_Routes/User_API_Routes/user_Api_Routes");

//import user get all courses
const User_get_all_course = require("./Routes/User_Routes/User_API_Routes/user_course_routes.js");

//import user enrollment
//import course enrollment
const user_course_enrollment = require("./Routes/User_Routes/User_API_Routes/user_enrollemnt_routes");

//import user get enrollment course"s lesson
const user_enrollment_lesson = require("./Routes/User_Routes/User_API_Routes/user_get_enrollment_course_lesson.js");

//import user get all quizes & access quiz
const user_get_all_quiz = require("./Routes/User_Routes/User_API_Routes/user_get_all_quiz");

//import user submit review
const user_submit_review = require("./Routes/User_Routes/User_API_Routes/user_submit_review");

//import user dashboard
const user_dashboard = require("./Routes/User_Routes/User_API_Routes/user_dashboard");

//import user get all categories
const user_categories=require("./Routes/User_Routes/User_API_Routes/user_get_all_category");




//import admin auth routes
const admin_Login = require("./Routes/Admin_Routes/Admin_auth_routes/admin_auth_routes");
//Category routes
//Admin Create Category Routes
const admin_create_category = require("./Routes/Admin_Routes/Admin_api_routes/admin_category_api");

//Course routes
//Admin Create course routes
const admin_create_course = require("./Routes//Admin_Routes//Admin_api_routes//admin_course_api.js");

//Lesson routes
//Admin create Lesson Routes
const admin_create_lesson = require("./Routes/Admin_Routes/Admin_api_routes/admin_lesson_api.js");

//Quiz routes
//Admin create Quiz Routes
const admin_create_quiz = require("./Routes/Admin_Routes/Admin_api_routes/admin_create_quiz_api");

//Question Routes
//Admin create question routes
const admin_create_question = require("./Routes/Admin_Routes/Admin_api_routes/admin_question_api");

//Options Routes
//Admin add options routes
const admin_create_option = require("./Routes/Admin_Routes/Admin_api_routes/admin_option_create.js");

//Admin profile
//Admin Show Profile Routes
const admin_profile = require("./Routes/Admin_Routes/Admin_api_routes/admin_profile_api");

//Admin get all student details
const admin_student_manage=require("./Routes/Admin_Routes/Admin_api_routes/admin_student_management_api.js");

//Admin get all reviews
const admin_get_all_reviews=require("./Routes/Admin_Routes/Admin_api_routes/admin_review_api.js");


//AI_ChatBot
//import Ai chatbot route
const send_conversation = require("./AI_ChatBot_route/Ai_chatBot_route");



// 3. Create Express application
const app = express();
//cookie parser

app.use(cookieParser());
// CORS configuration

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
}));

// 4. Middleware
app.use(express.json());

//Controllers route
//user auth api
app.use("/api", user_register);

//user API
app.use("/api", User_API);

//user get all courses
app.use("/api", User_get_all_course);

//user  enrollment course
app.use("/api",user_course_enrollment)

//user get enrollment course's lesson
app.use("/api", user_enrollment_lesson);

//user get all quizzes
app.use("/api", user_get_all_quiz);

//user submit review
app.use("/api", user_submit_review);

//user get dashboard
app.use("/api", user_dashboard);

//user get all categoris
app.use("/api",user_categories);




//Admin auth api
app.use("/api",admin_Login);

//Admin Profile API
//Admin Show Profile
app.use("/api", admin_profile);

//Admin Category Api
//Admin Category Api
app.use("/api", admin_create_category);

//Admin Api
//Admin Course Api
app.use("/api", admin_create_course);

//Admin Lesson Api
app.use("/api", admin_create_lesson);

//Admin Quiz Api
app.use("/api", admin_create_quiz);

//Admin question api
app.use("/api", admin_create_question);

//Admin option api
app.use("/api", admin_create_option);

//Admin student management
app.use("/api",admin_student_manage);

//Admin get all review
app.use("/api",admin_get_all_reviews)

//AI_ChatBot API
app.use("/api", send_conversation);

// 6. Start the server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
