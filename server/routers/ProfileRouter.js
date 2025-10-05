const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const upload = require("../middlewares/multer");
const { getProfile, updateProfile } = require("../controllers/ProfileController");

const profileRouter = express.Router();

profileRouter.get("/profile", authMiddleware, getProfile);
profileRouter.patch("/profile", authMiddleware, upload.single("profilePhoto"), updateProfile);

module.exports = profileRouter;
