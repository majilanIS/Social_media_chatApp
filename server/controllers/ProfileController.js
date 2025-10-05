const userModel = require("../models/userModel");
const imagekit = require("../utils/imagekit"); 

// GET PROFILE
const getProfile = async (req, res) => {
  try {
    console.log("Auth user info:", req.user); 

    const userId = req.user?.id; 
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized: No user ID" });
    }

    const user = await userModel
      .findById(userId)
      .populate("followers")
      .populate("following")
      .populate("posts");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (err) {
    console.error("Error fetching profile:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};


// PATCH /api/users/profile
const updateProfile = async (req, res) => {
    try {
      console.log("Multer file", req.file)
      console.log("Body data", req.body)
    const userId = req.user.id;
    const { fullName, bio } = req.body;

    const user = await userModel.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    // ✅ Safe check for file
    if (req.file) {
      try {
        const uploadResponse = await imagekit.upload({
          file: req.file.buffer,
          fileName: `${userId}_profile.jpg`,
          folder: "/profiles",
        });
          console.log("ImageKit response", uploadResponse)
        user.profilePhoto = uploadResponse.url;
      } catch (uploadErr) {
        console.error("Image upload failed:", uploadErr.message);
        return res.status(500).json({ message: "Image upload failed" });
      }
    }

    if (fullName) user.fullName = fullName;
    if (bio) user.bio = bio;

    await user.save();
    const updatedUser = await userModel.findById(userId).select("-password");
    res.json(updatedUser);

  } catch (err) {
    console.error("Error updating profile:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};


module.exports = { updateProfile, getProfile };
