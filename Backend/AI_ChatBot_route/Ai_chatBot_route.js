const express = require("express");
const router = express.Router();

// Import conversation controller
const {
    createConversation,
    getAllConversations
} = require("../AI_ChatBot_Controller/conversation_controller");

// Import rate limiter
const RateLimiter = require("../AI_ChatBot_Service/ollama_rate");

// Import chat message controller
const chatmsg = require("../AI_ChatBot_Controller/chat_msg_controller");

// Import admin authentication middleware
const admin_auth=require("../Middleware/Admin_Auth_Middleware/admin_middleware");
// Create new conversation - Public
router.post("/conversation/create", RateLimiter, createConversation);

// Send chat message - Public
router.post("/send/chat", RateLimiter, chatmsg);

// Get all conversations - Admin only
router.get("/get/all/conversation", admin_auth, getAllConversations);

module.exports = router;
