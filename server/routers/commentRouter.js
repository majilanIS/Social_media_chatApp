const express = require('express')
const { getUser, getUsers, editUser, followUnfollowUser } = require('../controllers/userController')
const authMiddleware = require('../middlewares/authMiddleware')

const commnetRouter = express.Router()

//USER ROUTES
commnetRouter.get('/users/:id', getUser)
commnetRouter.get('/users/', getUsers)
commnetRouter.patch('/users/:id', authMiddleware, editUser)
commnetRouter.patch('/users/:id/follow-unfollow', authMiddleware, followUnfollowUser);


module.exports = commnetRouter;