import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:2025"); // connect to server

const MiddleBoard = () => {
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    // Receive messages from server
    socket.on("message", (msg) => {
      setMessages((prev) => [...prev, { id: Date.now(), text: msg, sender: "❄️" }]);
    });

    return () => socket.off("message"); // cleanup
  }, []);

  const sendMessage = () => {
    if (!chatInput.trim()) return;

    // Send message to server
    socket.emit("message", chatInput);

    // Add message locally
    setMessages((prev) => [...prev, { id: Date.now(), text: chatInput, sender: "You" }]);
    setChatInput("");
  };

  return (
    <div
      style={{
        width: "500px",
        margin: "30px auto",
        border: "2px solid #0078d7",
        borderRadius: "10px",
        padding: "20px",
        backgroundColor: "#f9f9f9",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#0078d7",
          marginBottom: "15px",
        }}
      >
        💬 Chat Room
      </h2>

      <div
        style={{
          border: "1px solid #ccc",
          borderRadius: "8px",
          height: "300px",
          overflowY: "auto",
          padding: "10px",
          backgroundColor: "#fff",
          marginBottom: "10px",
        }}
      >
        {messages.map((m) => (
          <p
            key={m.id}
            style={{
              backgroundColor: m.sender === "You" ? "#e0f7fa" : "#f1f1f1",
              padding: "8px 10px",
              borderRadius: "6px",
              margin: "5px 0",
              textAlign: m.sender === "You" ? "right" : "left",
            }}
          >
            <strong>{m.sender}:</strong> {m.text}
          </p>
        ))}
      </div>

      <div style={{ display: "flex", gap: "10px" }}>
        <input
          type="text"
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          placeholder="Type a message..."
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            outline: "none",
            fontSize: "14px",
          }}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          style={{
            padding: "10px 15px",
            backgroundColor: "#0078d7",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold",
            transition: "background 0.3s",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#005fa3")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#0078d7")}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default MiddleBoard;
