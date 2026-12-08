
const rateLimit = require("express-rate-limit");

const chatLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    limit: 5,            // Maximum 5 requests per window

    message: {
        success: false,
        message: "Too many requests. Please try again after one minute."
    },

    standardHeaders: "draft-8",
    legacyHeaders: false,

    // Prevent unnecessary rate-limit storage for successful requests
    // No skipSuccessfulRequests: successful AI requests also count.
});

module.exports = chatLimiter;
