import React from "react";
import { NavLink } from "react-router-dom";
import "./Dashboard.css";

const Sidebar = ({ handleLogout }) => (
  <div className="sidebar">
    <div>
      <h2>🍽️ Admin Panel</h2>
      <ul>
        <li><NavLink to="" end>Dashboard</NavLink></li>
        <li><NavLink to="reservations">Reservations</NavLink></li>
        <li><NavLink to="customers">Customers</NavLink></li>
        <li><NavLink to="menu">Menu</NavLink></li>
        <li><NavLink to="orders">Orders</NavLink></li>
        <li><NavLink to="profile">Profile</NavLink></li>
      </ul>
    </div>
    <button className="logout-btn" onClick={handleLogout}>Logout</button>
  </div>
);

export default Sidebar;
