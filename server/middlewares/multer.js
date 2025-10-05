// server/middlewares/multer.js
const multer = require("multer");

const storage = multer.memoryStorage(); // keeps file in memory as buffer
const upload = multer({ storage });

module.exports = upload;
