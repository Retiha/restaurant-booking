import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AdminLogin from "./Login";
import Dashboard from "./Dashboard";

const AdminRoutes = () => {
  const token = localStorage.getItem("adminToken");

  return (
    <Routes>
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin/dashboard"
        element={token ? <Dashboard /> : <Navigate to="/admin/login" />}
      />
    </Routes>
  );
};

export default AdminRoutes;
