// server/routers/messageRouter.js
const express = require("express");
const {
  sendMessage,
  getMessages,
  markAsRead,
  deleteMessage,
} = require("../controllers/messageController");
const authMiddleware = require("../middlewares/authMiddleware");

const MessageRouter = express.Router();

// 📩 Send a message
MessageRouter.post("/message", authMiddleware, sendMessage);

// 📥 Get messages with a specific user
MessageRouter.get("/message:userId", authMiddleware, getMessages);

// ✅ Mark a message as read
MessageRouter.patch("/message:id/read", authMiddleware, markAsRead);

// ❌ Delete a message
MessageRouter.delete("/message:id", authMiddleware, deleteMessage);

module.exports = MessageRouter;
