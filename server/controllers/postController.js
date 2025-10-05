const fs = require('fs');
const postModel = require("../models/postModels");
const imagekit = require('../utils/imageKit');


// ===== CREATE POST =====
// POST: api/posts
const createPost = async (req, res) => {
  try {
    const { title, description } = req.body;
    const imageFile = req.file; 

    // Validate required fields
    if (!title || !description) {
      return res.status(400).json({ success: false, message: "Title and description are required" });
    }
    if (!imageFile) {
      return res.status(400).json({ success: false, message: "Image is required" });
    }

    // Use buffer from memory storage
    const fileBuffer = imageFile.buffer;

    // Upload to ImageKit
    const response = await imagekit.upload({
      file: fileBuffer,
      fileName: imageFile.originalname,
      folder: "/blogs",
    });

    // Generate optimized URL
    const optimizationUrl = imagekit.url({
      path: response.filePath,
      transformation: [
        { quality: 'auto' },
        { format: 'webp' },
        { width: '1280' },
      ]
    });

    const image = optimizationUrl;

    // Save new post
    const newPost = new postModel({
      title,
      description,
      image,
      author: req.user.id
    });

    await newPost.save();
    res.status(201).json({ success: true, post: "Blog added successfully" });
  } catch (error) {
    console.error("CreatePost Error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = createPost;


// ===== GET ALL POSTS =====
// GET: api/posts
const getPosts = async (req, res) => {
    try {
        // Fetch all posts, newest first
        const posts = await postModel.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: posts.length,
            posts
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

// ===== GET SINGLE POST =====
// GET: api/posts/:id
const getPost = async (req, res) => {
    try {
        const post = await postModel.findById(req.params.id);
        if (!post) {
            return res.status(404).json({ success: false, message: "Post not found" });
        }
        res.status(200).json({ success: true, post });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// ===== EDIT POST =====
// PATCH: api/posts/:id
const editPost = async (req, res) => {
    try {
        const { title, description } = req.body;
        
        //user only edit your post
         if (post.author.toString() !== req.user.id) {
            return res.status(403).json({ success: false, message: "Not authorized" });
        }

        const post = await postModel.findById(req.params.id);

        if (!post) {
            return res.status(404).json({ success: false, message: "Post not found" });
        }

        // Only update fields if provided
        post.title = title || post.title;
        post.description = description || post.description;

        await post.save();
        res.status(200).json({ success: true, post });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// ===== DELETE POST =====
// DELETE: api/posts/:id
const deletePost = async (req, res) => {
    try {
        //user delete your own post
        if (post.author.toString() !== req.user.id) {
            return res.status(403).json({ success: false, message: "Not authorized" });
        }

        const post = await postModel.findByIdAndDelete(req.params.id);
        if (!post) {
            return res.status(404).json({ success: false, message: "Post not found" });
        }
        res.status(200).json({ success: true, message: "Post deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// ===== LIKE/UNLIKE POST =====
// PATCH: api/posts/:id/like
const likeUnlikePost = async (req, res) => {
    try {
        const post = await postModel.findById(req.params.id);
        if (!post) {
            return res.status(404).json({ success: false, message: "Post not found" });
        }

        const userId = req.user.id;

        if (post.likes.includes(userId)) {
            // Unlike
            post.likes = post.likes.filter(id => id.toString() !== userId);
        } else {
            // Like
            post.likes.push(userId);
        }

        await post.save();
        res.status(200).json({ success: true, likes: post.likes.length, post });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};


module.exports = {
    createPost,
    getPosts,
    getPost,
    editPost,
    deletePost,
    likeUnlikePost,
}