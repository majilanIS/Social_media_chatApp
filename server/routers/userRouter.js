const express = require('express')
const userRouter = express.Router()
const { registerUser,
  loginUser,
  getUser,
  getUsers,
  editUser,
  followUnfollowUser,
  changeUserAvatar
  } = require('../controllers/userController')
const authMiddleware = require('../middlewares/authMiddleware')
  
  //USER ROUTES
userRouter.post('/users/register', registerUser)
userRouter.post('/users/login', loginUser)
userRouter.get('/users/:id', getUser)
userRouter.get('/users/', getUsers)
userRouter.patch('/users/:id',authMiddleware, editUser)
userRouter.get('/users/:id/follow-unfollow', authMiddleware, followUnfollowUser)
userRouter.post('/users/avatar', changeUserAvatar)

module.exports = userRouter;
