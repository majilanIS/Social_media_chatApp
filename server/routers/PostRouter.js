const express = require('express');
const {createPost, getPost, getPosts, editPost, deletePost, likeUnlikePost} = require('../controllers/postController');

const authMiddleware = require('../middlewares/authMiddleware');
const upload = require('../middlewares/multer');

const postRouter = express.Router();

// ===== POST ROUTES =====
postRouter.post('/posts', authMiddleware, upload.single('image'), createPost);        
postRouter.get('/posts', getPosts);       
postRouter.get('/posts/:id',  authMiddleware, getPost);      
postRouter.patch('/posts/:id', authMiddleware, editPost);    
postRouter.delete('/posts/:id', authMiddleware, deletePost); 
postRouter.patch('/posts/:id/like',  authMiddleware, likeUnlikePost); 

module.exports = postRouter;