// src/admin/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import ReservationTable from "./ReservationTable";
import CustomerTable from "./CustomerTable";
import OrderTable from "./OrderTable";
import axios from "axios";
import { Line } from "react-chartjs-2";
import toast from "react-hot-toast";
import "./Dashboard.css";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

// Dashboard Home (stats + chart)
const DashboardHome = ({ stats }) => (
  <>
    <div className="stats-cards">
      <div className="card">Total: {stats.totalReservations}</div>
      <div className="card green">Confirmed: {stats.confirmedReservations}</div>
      <div className="card red">Cancelled: {stats.cancelledReservations}</div>
      <div className="card blue">Revenue: ₹{stats.totalRevenue}</div>
    </div>

    {stats.dailyBookings && Object.keys(stats.dailyBookings).length > 0 && (
      <div className="chart-container">
        <Line
          data={{
            labels: Object.keys(stats.dailyBookings),
            datasets: [
              {
                label: "Daily Bookings",
                data: Object.values(stats.dailyBookings),
                borderColor: "rgba(59,130,246,1)",
                backgroundColor: "rgba(59,130,246,0.2)",
                tension: 0.4,
              },
            ],
          }}
        />
      </div>
    )}
  </>
);

const Dashboard = () => {
  const [stats, setStats] = useState({});
  const [reservations, setReservations] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [orders, setOrders] = useState([]);
  const token = localStorage.getItem("adminToken");

  if (!token) {
    window.location.href = "/admin/login"; // redirect if not logged in
  }

  // Fetch Dashboard stats
  const fetchStats = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/v1/admin/dashboard",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setStats(data.stats || {});
    } catch (error) {
      console.error("Stats fetch error:", error.response || error);
      toast.error("Failed to fetch dashboard stats");
    }
  };

  // Fetch Reservations
  const fetchReservations = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/v1/admin/reservations",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setReservations(data.reservations || []);
    } catch (error) {
      console.error("Reservations fetch error:", error.response || error);
      toast.error("Failed to fetch reservations");
    }
  };

  // Fetch Customers
  const fetchCustomers = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/v1/admin/customers",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCustomers(data.customers || []);
    } catch (error) {
      console.error("Customers fetch error:", error.response || error);
      toast.error("Failed to fetch customers");
    }
  };

  // Fetch Orders
  const fetchOrders = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/v1/admin/orders",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setOrders(data.orders || []);
    } catch (error) {
      console.error("Orders fetch error:", error.response || error);
      toast.error("Failed to fetch orders");
    }
  };

  useEffect(() => {
    fetchStats(); // only stats on dashboard load
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    window.location.href = "/admin/login";
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <div className="sidebar">
        <div>
          <h2>🍽️ Admin Panel</h2>
          <ul>
            <li>
              <NavLink to="" end>
                Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink to="reservations">Reservations</NavLink>
            </li>
            <li>
              <NavLink to="customers">Customers</NavLink>
            </li>
            <li>
              <NavLink to="orders">Orders</NavLink>
            </li>
          </ul>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <Routes>
          {/* Dashboard stats + chart */}
          <Route index element={<DashboardHome stats={stats} />} />

          {/* Reservations page */}
          <Route
            path="reservations"
            element={
              <ReservationTable
                reservations={reservations}
                fetchReservations={fetchReservations}
              />
            }
          />

          {/* Customers page */}
          <Route
            path="customers"
            element={
              <CustomerTable
                customers={customers}
                fetchCustomers={fetchCustomers}
              />
            }
          />

          {/* Orders page */}
          <Route
            path="orders"
            element={
              <OrderTable orders={orders} fetchOrders={fetchOrders} />
            }
          />
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;
