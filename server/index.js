// ===== Import Dependencies =====
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoDB = require("./config/db"); // MongoDB connection
const { notFound, errorHandler } = require("./middlewares/errorMiddleware");

// ===== Routers =====
const userRouter = require("./routers/userRouter");
const postRouter = require("./routers/PostRouter");
const messageRouter = require("./routers/messageRouter");
const commentRouter = require("./routers/commentRouter");
const profileRouter = require("./routers/ProfileRouter");

// ===== Initialize =====
dotenv.config();
const app = express();
const server = http.createServer(app);

// ===== Socket.IO Setup =====
const io = new Server(server, {
  cors: {
    origin: [
      "http://localhost:5173", // Vite default
      "https://admin.socket.io"
    ],
    credentials: true,
  },
});

// ===== MongoDB Connection =====
mongoDB();

// ===== Middlewares =====
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:3000",
      "https://admin.socket.io",
    ],
    credentials: true,
  })
);

// ===== API Routes =====
app.use("/api", userRouter);
app.use("/api", postRouter);
app.use("/api", messageRouter);
app.use("/api", commentRouter);
app.use("/api/users", profileRouter);

// ===== Default Route =====
app.get("/api", (req, res) => {
  res.send("✅ API is running successfully...");
});

// ===== Socket.IO Events =====
io.on("connection", (socket) => {
  console.log("🟢 User connected:", socket.id);

  // Listen to messages from a user
  socket.on("message", (data) => {
    console.log("💬 Message from client:", data);

    // Broadcast to all clients, including sender
    socket.broadcast.emit("message", data);
  });

  socket.on("disconnect", () => {
    console.log("🔴 User disconnected:", socket.id);
  });
});

// ===== Error Handling =====
app.use(notFound);
app.use(errorHandler);

// ===== Server Listen =====
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}/api`);
});
