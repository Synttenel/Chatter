const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const messageController = require("../controllers/messageController");
const messageRateLimiter = require("../middleware/rateLimiter");

// Enviar uma mensagem
router.post(
    "/",
    authMiddleware,
    messageRateLimiter,
    messageController.sendMessage,
);

module.exports = router;