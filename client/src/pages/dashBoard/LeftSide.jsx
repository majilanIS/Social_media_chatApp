import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:2025");

const LeftSide = ({ currentUserId }) => {
  const [profiles, setProfiles] = useState([]);

  useEffect(() => {
    const fetchProfiles = async () => {
      const res = await fetch("http://localhost:2025/api/users");
      const data = await res.json();
      setProfiles(data);
    };

    fetchProfiles();

    // Notify server this user is online
    if (currentUserId) socket.emit("join", currentUserId);

    // Listen for status updates
    socket.on("statusUpdate", ({ userId, status }) => {
      setProfiles((prev) =>
        prev.map((p) => (p._id === userId ? { ...p, status } : p))
      );
    });

    return () => socket.disconnect();
  }, [currentUserId]);

  return (
    <div style={{ padding: "1rem", borderRight: "1px solid #ccc", width: "20%" }}>
      <h2>Profiles</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {profiles.map((p) => (
          <li key={p._id} style={{ marginBottom: "10px" }}>
            <strong>{p.fullName}</strong> <br />
            <small style={{ color: p.status === "Online" ? "green" : "gray" }}>
              {p.status || "Offline"}
            </small>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LeftSide;
