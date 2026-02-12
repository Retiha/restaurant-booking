import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AdminLogin from "./Login";
import Dashboard from "./Dashboard";

const AdminRoutes = () => {
  const token = localStorage.getItem("adminToken"); // check if admin logged in

  return (
    <Routes>
      <Route path="login" element={<AdminLogin />} />
      <Route
        path="dashboard/*"
        element={token ? <Dashboard /> : <Navigate to="login" />}
      />
    </Routes>
  );
};

export default AdminRoutes;
