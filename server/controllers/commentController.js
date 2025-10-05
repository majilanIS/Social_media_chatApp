const commentModel = require("../models/commentModel");

// ===== ADD COMMENT =====
// POST: api/posts/:id/comments
const addComment = async (req, res) => {
    try {
        const { text } = req.body;

        if (!text) {
            return res.status(400).json({ success: false, message: "Comment text is required" });
        }

        const newComment = new commentModel({
            text,
            author: req.user.id,   
            post: req.params.id    
        });

        await newComment.save();
        res.status(201).json({ success: true, message: "Comment added", comment: newComment });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// ===== GET COMMENTS =====
// GET: api/posts/:id/comments
const getComments = async (req, res) => {
    try {
        const comments = await commentModel.find({ post: req.params.id })
            .sort({ createdAt: -1 })
            .populate("author", "fullName email"); 

        res.status(200).json({ success: true, count: comments.length, comments });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// ===== DELETE COMMENT =====
// DELETE: api/posts/:postId/comments/:commentId
const deleteComment = async (req, res) => {
    try {
        const { commentId } = req.params;
        const comment = await commentModel.findById(commentId);

        if (!comment) {
            return res.status(404).json({ success: false, message: "Comment not found" });
        }

        // Optional: only author can delete
        if (comment.author.toString() !== req.user.id) {
            return res.status(403).json({ success: false, message: "Not authorized" });
        }

        await comment.deleteOne();
        res.json({ success: true, message: "Comment deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    addComment,
    getComments,
    deleteComment
};