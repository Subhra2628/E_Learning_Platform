
const ollamaConfig = require("../config/ollama");

const AI_service = async (messages) => {
    try {
        const controller = new AbortController();

        // Set request timeout
        const timeout = setTimeout(() => {
            controller.abort();
        }, 60000);

        let response;

        try {
            response = await fetch(
                `${ollamaConfig.baseURL}/api/chat`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        model: ollamaConfig.model,
                        messages: messages,
                        stream: false
                    }),
                    signal: controller.signal
                }
            );
        } finally {
            clearTimeout(timeout);
        }

        // Check HTTP response
        if (!response.ok) {
            const error = await response.text();
            throw new Error(`Ollama API Error: ${error}`);
        }

        // Convert JSON response
        const data = await response.json();

        // Validate AI response
        if (!data.message || typeof data.message.content !== "string") {
            throw new Error("Invalid response received from Ollama");
        }

        return data.message.content.trim();

    } catch (error) {
        console.error("AI Service Error:", error);

        if (error.name === "AbortError") {
            throw new Error("Ollama request timed out");
        }

        throw error;
    }
};

module.exports = AI_service;
