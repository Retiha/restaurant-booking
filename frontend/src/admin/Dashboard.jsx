import React from "react";
import ReservationTable from "./ReservationTable";

const Dashboard = () => {
  return (
    <div className="admin-dashboard">
      <h1>Welcome Admin</h1>
      <ReservationTable />
    </div>
  );
};

export default Dashboard;
