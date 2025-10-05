const Message = require("../models/messageModel");
const User = require("../models/userModel");

// 📩 Send a message
const sendMessage = async (req, res) => {
  try {
    const { receiver, content } = req.body;
    const sender = req.user._id; // from auth middleware

    if (!receiver || !content) {
      return res.status(400).json({ error: "Receiver and content are required" });
    }

    const message = await Message.create({
      sender,
      receiver,
      content,
    });

    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 📥 Get all messages between two users
const getMessages = async (req, res) => {
  try {
    const { userId } = req.params; // chat with this user
    const currentUserId = req.user._id;

    const messages = await Message.find({
      $or: [
        { sender: currentUserId, receiver: userId },
        { sender: userId, receiver: currentUserId },
      ],
    }).sort({ createdAt: 1 }); // sort by time ascending

    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Mark a message as read
const markAsRead = async (req, res) => {
  try {
    const { id } = req.params;

    const message = await Message.findByIdAndUpdate(
      id,
      { isRead: true },
      { new: true }
    );

    if (!message) return res.status(404).json({ error: "Message not found" });

    res.json(message);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ❌ Delete a message
const deleteMessage = async (req, res) => {
  try {
    const { id } = req.params;

    const message = await Message.findByIdAndDelete(id);

    if (!message) return res.status(404).json({ error: "Message not found" });

    res.json({ message: "Message deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  sendMessage,
  getMessages,
  markAsRead,
  deleteMessage,
};
