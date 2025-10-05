import React, { useState } from 'react';
import classes from './Login.module.css';
import Loader from '../../components/loader/Loader';
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setError("Please fill all fields");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("http://localhost:2025/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      setSuccess("Login successful!");
      console.log("User data and token:", data);

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));
      // Optionally redirect: window.location.href = "/dashboard";
        // Redirect to dashboard
      navigate("/dashboard");

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={classes.loginContainer}>
      <h1>Login</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}
      <form onSubmit={handleSubmit} className={classes.loginForm}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          autoComplete="email"
          className={classes.loginInput}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          autoComplete="current-password"
          className={classes.loginInput}
        />
        <button
          type='submit'
          disabled={loading}
          className={classes.loginButton}>
          {loading ? (
            <Loader size={20} color="red" className={classes.loaderInline} />
          ) : (
            "Login"
          )}
        </button>
      </form>
        <div className={classes.login_link}>
            <p>if you don't have? 
              <a href="/register"><span> Sign Up</span></a>
            </p>
        </div>
    </div>
  );
};

export default LoginPage;
