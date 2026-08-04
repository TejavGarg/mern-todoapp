import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_URL, authHeader } from "../api.js";
import Todo from "./Todo.jsx";
import "./Dashboard.css";

function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await axios.get(`${API_URL}/profile`, authHeader());
      setUser(res.data);
    } catch (err) {
      // Token missing/expired/invalid — send back to login
      console.error(err);
      handleLogout();
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (loading) {
    return <p className="dashboard-loading">Loading your page…</p>;
  }

  return (
    <div className="dashboard-wrap">
      <div className="topbar">
        <span className="topbar-greeting">
          Welcome, <strong>{user?.name}</strong>
        </span>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
      <Todo />
    </div>
  );
}

export default Dashboard;