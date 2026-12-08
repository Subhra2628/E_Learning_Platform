
import { useState } from "react";
import {
  MessageCircle,
  X,
  Send,
  Bot,
} from "lucide-react";

import api from "../../API_Interceptors/axios_instance";

function AIChatbot() {
  // Chat window state
  const [isOpen, setIsOpen] = useState(false);

  // Conversation details
  const [conversation, setConversation] = useState(null);
  const [creatingConversation, setCreatingConversation] = useState(false);

  // Input state
  const [message, setMessage] = useState("");

  // Chat messages state
  const [messages, setMessages] = useState([]);

  // Loading and error states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Create conversation
  const startConversation = async () => {
    if (conversation || creatingConversation) return;

    setCreatingConversation(true);
    setError("");

    try {
      const response = await api.post("/conversation/create");

      const newConversation = response.data.conversation;

      setConversation({
        id: newConversation.id,
        token: newConversation.token,
      });

    } catch (err) {
      console.error("Conversation creation error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to start chatbot. Please try again."
      );

    } finally {
      setCreatingConversation(false);
    }
  };

  // Open chat window
  const handleOpenChat = () => {
    setIsOpen(true);
    startConversation();
  };

  // Send message to backend
  const handleSendMessage = async (e) => {
    e.preventDefault();

    const userMessage = message.trim();

    if (!userMessage || loading || !conversation) return;

    // Display user message
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: userMessage,
      },
    ]);

    // Clear input
    setMessage("");
    setError("");
    setLoading(true);

    try {
      // Send message with conversation ID and token
      const response = await api.post("/send/chat", {
        conversationId: conversation.id,
        token: conversation.token,
        message: userMessage,
      });

      // Extract AI response
      const aiReply = response.data.assistantMessage.content;

      // Display AI response
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: aiReply,
        },
      ]);

    } catch (err) {
      console.error("Chatbot API error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to connect to AI assistant. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={handleOpenChat}
          className="fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition-all hover:scale-105 hover:bg-blue-700"
          aria-label="Open AI Tutor"
        >
          <MessageCircle size={26} />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 flex h-[500px] w-[calc(100%-32px)] max-w-sm flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">

          {/* Header */}
          <div className="flex items-center justify-between bg-blue-600 px-5 py-4 text-white">

            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-white/20">
                <Bot size={23} />
              </div>

              <div>
                <h3 className="font-semibold">
                  AI Learning Assistant
                </h3>

                <p className="text-xs text-blue-100">
                  Your personal learning helper
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-2 transition-colors hover:bg-white/20"
              aria-label="Close AI Tutor"
            >
              <X size={20} />
            </button>

          </div>

          {/* Chat Messages */}
          <div className="flex flex-1 flex-col gap-4 overflow-y-auto bg-slate-50 p-4">

            {/* Welcome Message */}
            {messages.length === 0 && (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">

                <div className="flex size-14 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <Bot size={30} />
                </div>

                <h4 className="text-lg font-semibold text-slate-800">
                  Hello! How can I help you?
                </h4>

                <p className="max-w-xs text-sm leading-6 text-slate-500">
                  Ask me anything about your courses,
                  programming, or learning topics.
                </p>

              </div>
            )}

            {/* Display Messages */}
            {messages.map((item, index) => (
              <div
                key={index}
                className={`max-w-[85%] whitespace-pre-wrap break-words rounded-xl px-4 py-3 text-sm leading-6 ${
                  item.role === "user"
                    ? "ml-auto bg-blue-600 text-white"
                    : "mr-auto border border-slate-200 bg-white text-slate-700"
                }`}
              >
                {item.content}
              </div>
            ))}

            {/* Conversation Creation */}
            {creatingConversation && (
              <p className="text-center text-sm text-slate-500">
                Starting your conversation...
              </p>
            )}

            {/* Loading Indicator */}
            {loading && (
              <div className="mr-auto rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500">
                AI is thinking...
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="text-center text-sm text-red-500">
                <p>{error}</p>

                {!conversation && !creatingConversation && (
                  <button
                    type="button"
                    onClick={startConversation}
                    className="mt-2 font-semibold text-blue-600 underline"
                  >
                    Try again
                  </button>
                )}
              </div>
            )}

          </div>

          {/* Message Input */}
          <form
            onSubmit={handleSendMessage}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
          >

            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask your question..."
              disabled={loading || !conversation}
              className="min-w-0 flex-1 rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
            />

            <button
              type="submit"
              disabled={!message.trim() || loading || !conversation}
              className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Send message"
            >
              <Send size={18} />
            </button>

          </form>

        </div>
      )}
    </>
  );
}

export default AIChatbot;
