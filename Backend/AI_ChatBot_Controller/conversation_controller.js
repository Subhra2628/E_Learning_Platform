
const prisma = require("../config/prisma");
const crypto = require("crypto");

// Create new conversation - Public
const createConversation = async (req, res) => {
  try {
    // Generate secure random token
    const token = crypto.randomBytes(32).toString("hex");

    // Create new conversation
    const conversation = await prisma.conversation.create({
      data: {
        token,
        title: "New Chat",
      },
      select: {
        id: true,
        token: true,
        title: true,
        createdAt: true,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Conversation created successfully",
      conversation,
    });

  } catch (error) {
    console.error("Create Conversation Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Get all conversations - Admin only
const getAllConversations = async (req, res) => {
  try {
    const conversations = await prisma.conversation.findMany({
      orderBy: {
        updatedAt: "desc",
      },
      select: {
        id: true,
        title: true,
        createdAt: true,
        updatedAt: true,
        _count: {
          select: {
            messages: true,
          },
        },
      },
    });

    return res.status(200).json({
      success: true,
      totalConversations: conversations.length,
      conversations,
    });

  } catch (error) {
    console.error("Get Conversations Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = {
  createConversation,
  getAllConversations,
};
