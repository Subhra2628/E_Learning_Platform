require("dotenv").config();
const ollamaConfig = {
    baseURL: process.env.OLLAMA_BASE_URL,
    model: process.env.OLLAMA_MODEL
};
module.exports=ollamaConfig;
