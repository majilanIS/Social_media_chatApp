const httpError = require('../models/errorModel.js');
const userModel = require('../models/userModel.js');
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const mongoose = require('mongoose')
const { v4: uuid } = require('uuid').v4
const fs = require('fs')
const path = require('path')
const { uploadFile } = require('../utils/firebase');
// import the Firebase upload function

//++++++++++ =======  Register user
// POST: api/users/register
// Unprotected
const registerUser = async (req, res, next) => {
  try {
    const { fullName, email, password, confirmPassword } = req.body;

    if (!fullName || !email || !password || !confirmPassword) {
      return next(new httpError("Fill in all fields", 422));
    }
    
    //change the email to lowercase character
    const lowerCaseEmail = email.toLowerCase();

    //check exist the email
    const existEmail = await userModel.findOne({ email: lowerCaseEmail });
    if (existEmail) {
      return next(new httpError("Email already exists", 422));
    }
    
    //check match the password
    if (password !== confirmPassword) {
      return next(new httpError("Passwords don't match", 422));
    }

    //check the password requirement
    if (password.length < 6) {
      return next(new httpError("Password should be at least 6 characters", 422));
    }

    // Encrypt the password
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);

    // Save user (add user to the db)
    const newUser = new userModel({
      fullName,
      email: lowerCaseEmail,
      password: hashPassword
    });

    await newUser.save();
    res.status(201).json(newUser);

  } catch (error) {
    return next(new httpError(error.message));
  }
};

//++++++++++ =======  Login user
// POST: api/users/login
// Unprotected
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return next(new httpError("Fill in all fields", 422));
    }

    // Convert email to lowercase
    const lowerCaseEmail = email.toLowerCase();

    // Find user
    const user = await userModel.findOne({ email: lowerCaseEmail });
    if (!user) {
      return next(new httpError("User does not exist", 404));
    }
    const { password: userPassword, ...userInfo } = user._doc;

    // Compare password
    const isMatchPassword = await bcrypt.compare(password, user.password);
    if (!isMatchPassword) {
      return next(new httpError("Invalid password", 401));
    }
    
    const token = jwt.sign({ id:user._id }, process.env.JWT_SECRET, { expiresIn: '1d' })
     // Send response
    // res.status(200).json({
    //   message: "Login successful",
    //   token
    // });
    res.status(200).json({
      message: "Login successful",
      token,
      ...userInfo,
    });
  } catch (error) {
    return next(new httpError(error.message, 500));
  }
};


//++++++++++ =======  Get single user
// GET: api/users/:id
// Unprotected
const getUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await userModel.findById(id);
    if (!user) {
      return next(new httpError("User not found", 404));
    }

    // Exclude password
    const { password, ...userInfo } = user._doc;
    res.status(200).json(userInfo);
  } catch (error) {
    return next(new httpError(error.message, 500));
  }
};


//++++++++++ =======  Get all users
// GET: api/users
// Unprotected
const getUsers = async (req, res, next) => {
  try {
    const users = await userModel.find().limit(10).sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    return next(new httpError(error.message, 500));
  }
};


//++++++++++ =======  Edit user
// PATCH: api/users/id
// Protected
const editUser = async (req, res, next) => {
  try {
    const { fullName, bio } = req.body

  const editedUser = await userModel.findByIdAndUpdate(req.user.id, { fullName, bio }, { new: true })

    res.status(200).json(editedUser)
    res.json({ message: "User edited" });
  } catch (error) {
    return next(new httpError(error));
  }
};

//++++++++++ =======  Follow/Unfollow user
// get: api/users/:id/follow-unfollow
// Protected
const followUnfollowUser = async (req, res, next) => {
  try {
    const userToFollowId = req.params.id;

    // Prevent self-follow
    if (req.user.id === userToFollowId) {
      return next(new httpError("You can't follow/unfollow yourself", 400));
    }

    const currentUser = await userModel.findById(req.user.id);
    const userToFollow = await userModel.findById(userToFollowId);

    if (!userToFollow) {
      return next(new httpError("User to follow not found", 404));
    }

    const isFollowing = currentUser.following.includes(userToFollowId);

    let updatedUser;

    if (!isFollowing) {
      // Follow
      await currentUser.updateOne({ $push: { following: userToFollowId } });
      updatedUser = await userModel.findByIdAndUpdate(
        userToFollowId,
        { $push: { followers: req.user.id } },
        { new: true }
      );
      res.status(200).json({ message: "User followed", user: updatedUser });
    } else {
      // Unfollow
      await currentUser.updateOne({ $pull: { following: userToFollowId } });
      updatedUser = await userModel.findByIdAndUpdate(
        userToFollowId,
        { $pull: { followers: req.user.id } },
        { new: true }
      );
      res.status(200).json({ message: "User unfollowed", user: updatedUser });
    }
  } catch (error) {
    return next(new httpError(error.message, 500));
  }
};

//++++++++++ =======  Change user profile photo
// POST: api/users/avatar
// Protected


const changeUserAvatar = async (req, res, next) => {
  try {
    if (!req.files || !req.files.avatar) {
      return next(new httpError('Please choose an image', 422));
    }

    const { avatar } = req.files;

    // Check file size (500kb max)
    if (avatar.size > 500000) {
      return next(new httpError('Profile picture too big. Should be less than 500kb', 422));
    }

    // Upload to Firebase Storage
    const url = await uploadFile(avatar);

    if (!url) {
      return next(new httpError("Couldn't upload image to Firebase", 500));
    }

    // Update user's profile photo
    const updatedUser = await userModel.findByIdAndUpdate(
      req.user.id,
      { profilePhoto: url },
      { new: true }
    );

    res.status(200).json(updatedUser);

  } catch (error) {
    return next(new httpError(error.message, 500));
  }
};


module.exports = {
  registerUser,
  loginUser,
  getUser,
  getUsers,
  editUser,
  followUnfollowUser,
  changeUserAvatar
};
