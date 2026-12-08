
const express = require("express");
const router = express.Router();

const authMiddleware = require("../../../Middleware/Admin_Auth_Middleware/admin_middleware");

const admin_get_all_review=require("..//..//..//controller/Review/Admin/admin_get_all_review");
// Get all website and student reviews
router.get("/admin/reviews", authMiddleware, admin_get_all_review);

module.exports = router;
