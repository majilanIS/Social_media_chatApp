import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:2025");

const ChatBox = ({ userName }) => {
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on("message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => socket.off("message");
  }, []);

  const sendMessage = () => {
    if (!chatInput.trim()) return;

    const messageData = {
      text: chatInput,
      sender: userName,
      timestamp: new Date().toISOString(),
    };

    socket.emit("message", messageData);
    setChatInput("");
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: 10, width: 400 }}>
      <h3>Chat</h3>
      <div style={{ maxHeight: 300, overflowY: "auto", marginBottom: 10 }}>
        {messages.map((m, i) => (
          <p key={i}>
            <strong>{m.sender}:</strong> {m.text}
          </p>
        ))}
      </div>
      <input
        type="text"
        value={chatInput}
        onChange={(e) => setChatInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        placeholder="Type a message..."
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
};

export default ChatBox;
