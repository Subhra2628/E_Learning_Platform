
const systemmsg = require("../AI_ChatBot_Service/System_instructions");
const Ai_service = require("../AI_ChatBot_Service/Ollama_service");
const prisma = require("../config/prisma");
const topicclassifier = require("../AI_ChatBot_Service/chat_restriction");

const sendChatMessage = async (req, res) => {
    try {
        // 1. Get data from frontend
        const { conversationId, message, token } = req.body;

        // 2. Validate token
        if (typeof token !== "string" || !token.trim()) {
            return res.status(401).json({
                success: false,
                message: "Conversation token is required"
            });
        }

        // 3. Validate conversation ID
        const id = Number(conversationId);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid conversation ID"
            });
        }

        // 4. Validate message
        if (typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                success: false,
                message: "Message is required"
            });
        }

        const userContent = message.trim();

        if (userContent.length > 3000) {
            return res.status(400).json({
                success: false,
                message: "Message must not exceed 3000 characters"
            });
        }

        // 5. Verify conversation and token
        const conversation = await prisma.conversation.findFirst({
            where: {
                id: id,
                token: token.trim()
            }
        });

        if (!conversation) {
            return res.status(404).json({
                success: false,
                message: "Conversation not found"
            });
        }

        // 6. Check topic restriction
        const classification = await topicclassifier(userContent);

        if (classification === "RESTRICTED") {
            return res.status(403).json({
                success: false,
                message: "Please ask questions related to education, programming or technology."
            });
        }

        // 7. Save user message
        const userMessage = await prisma.chatMessage.create({
            data: {
                conversationId: id,
                role: "user",
                content: userContent
            }
        });

        // 8. Retrieve conversation history
        const history = await prisma.chatMessage.findMany({
            where: {
                conversationId: id
            },
            orderBy: {
                createdAt: "asc"
            },
            select: {
                role: true,
                content: true
            },
            take: 20
        });

        // 9. Add system instructions
        const messages = [
            {
                role: "system",
                content: systemmsg
            },
            ...history
        ];

        // 10. Generate AI response
        const AI_response = await Ai_service(messages);

        if (typeof AI_response !== "string" || !AI_response.trim()) {
            throw new Error("AI service returned an empty response");
        }

        // 11. Save assistant response
        const assistantMessage = await prisma.chatMessage.create({
            data: {
                conversationId: id,
                role: "assistant",
                content: AI_response
            }
        });

        // 12. Update conversation timestamp
        await prisma.conversation.update({
            where: { id },
            data: { updatedAt: new Date() }
        });

        // 13. Return response
        return res.status(200).json({
            success: true,
            message: "Response generated successfully",
            userMessage,
            assistantMessage
        });

    } catch (error) {
        console.error("Chat Message Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to generate AI response"
        });
    }
};

module.exports = sendChatMessage;
