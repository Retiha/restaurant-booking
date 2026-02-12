import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import "./Login.css";

const AdminLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [aboutVisible, setAboutVisible] = useState(false);

  const aboutRef = useRef(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/v1/admin/login",
        { username, password }
      );

      localStorage.setItem("adminToken", data.token);
      toast.success("Login Successful!");
      window.location.href = "/admin/dashboard";
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

  // Fade-in on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (!aboutRef.current) return;
      const rect = aboutRef.current.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        setAboutVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // trigger on mount

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
  <div className="admin-login">
    <div className="login-wrapper">

      {/* ABOUT SECTION - LEFT */}
      <div
        className={`about-section ${aboutVisible ? "visible" : ""}`}
        ref={aboutRef}
      >
        <h2>About</h2>
        <p>
          Welcome! Here you can manage reservations, monitor
          customers, and track all your restaurant operations easily
          from a centralized admin panel.
        </p>
        <p>
          Our platform ensures smooth workflow, analytics, and real-time
          insights so that you can provide the best service to your customers.
        </p>
      </div>

      {/* LOGIN CARD - RIGHT */}
      <div className="login-card">
        <div className="logo">
          <h1>FoodCart</h1>
        </div>
        <h2>Admin Login</h2>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Login</button>
        </form>
      </div>

    </div>
  </div>
);
};

export default AdminLogin;
