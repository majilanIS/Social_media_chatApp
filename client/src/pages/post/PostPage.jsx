import React, { useState } from "react";
import classes from "./PostPage.module.css";
import { useNavigate } from "react-router-dom";

const PostPage = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: null,
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate(); // ✅ useNavigate hook

  const handleChange = (e) => {
    if (e.target.name === "image") {
      setFormData({ ...formData, image: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const data = new FormData();
      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("image", formData.image);

      const token = localStorage.getItem("token");
      if (!token) throw new Error("Unauthorized: Please login first.");

      const res = await fetch("http://localhost:2025/api/posts", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: data,
      });

      let result;
      try {
        result = await res.json();
      } catch {
        throw new Error("Server response is not valid JSON");
      }

      if (!res.ok) throw new Error(result.message || `HTTP error! status: ${res.status}`);

      setMessage("✅ Blog uploaded successfully!");
      setFormData({ title: "", description: "", image: null });

      // ✅ Redirect after successful upload
      navigate("/profile");

    } catch (err) {
      setMessage("❌ " + err.message);
    } finally {
      setLoading(false);
    }
  };
   navigate('/dashboard')
  return (
    <div className={classes.container}>
      <h1 className={classes.title}>Post Content</h1>

      <form onSubmit={handleSubmit} className={classes.form}>
        <div className={classes.formGroup}>
          <label>Title:</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className={classes.formGroup}>
          <label>Description:</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className={classes.formGroup}>
          <label>Upload Image:</label>
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className={classes.button} disabled={loading}>
          {loading ? "Uploading..." : "Submit Post"}
        </button>
      </form>

      {message && <p className={classes.message}>{message}</p>}
    </div>
  );
};

export default PostPage;
