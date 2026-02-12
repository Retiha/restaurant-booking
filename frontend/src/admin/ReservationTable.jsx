import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { CSVLink } from "react-csv";
import "./ReservationTable.css";

const Reservation = ({ reservations, fetchReservations }) => {
  const [statusFilter, setStatusFilter] = useState("");
  const [dateRange, setDateRange] = useState({ start: "", end: "" });

  const handleCancel = async (id) => {
    try {
      const token = localStorage.getItem("adminToken");

      await axios.put(
        `http://localhost:5000/api/v1/admin/reservations/cancel/${id}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      toast.success("Reservation cancelled!");
      fetchReservations(); // refresh table
    } catch (error) {
      console.error(error);
      toast.error("Failed to cancel reservation");
    }
  };

  const handleFilterChange = async () => {
    const token = localStorage.getItem("adminToken");
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/v1/admin/reservations",
        {
          params: {
            status: statusFilter,
            startDate: dateRange.start,
            endDate: dateRange.end,
          },
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      fetchReservations(data.reservations || []);
    } catch {
      toast.error("Failed to fetch reservations");
    }
  };

  return (
    <div className="reservation-table-page">
      {/* Filters */}
      <div className="filters">
        <input
          type="date"
          value={dateRange.start}
          onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
        />
        
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All</option>
          <option value="confirmed">Confirmed</option>
          <option value="cancelled">Cancelled</option>
        </select>

        <button className="filter-btn" onClick={handleFilterChange}>
          Apply
        </button>

        <CSVLink
          data={reservations}
          filename="reservations.csv"
          className="export-btn"
        >
          Export CSV
        </CSVLink>
      </div>

      {/* Table */}
      <div className="reservation-table-container">
        <table className="reservation-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((r) => (
              <tr key={r._id}>
                <td>{r.firstName} {r.lastName}</td>
                <td>{r.email}</td>
                <td>{r.phone}</td>
                <td>{r.date}</td>
                <td>{r.time}</td>
                <td>
                  <span
                    className={
                      r.bookingStatus === "confirmed"
                        ? "status-confirmed"
                        : r.bookingStatus === "cancelled"
                        ? "status-cancelled"
                        : "status-pending"
                    }
                  >
                    {r.bookingStatus}
                  </span>
                </td>
                <td>
                  {r.bookingStatus !== "cancelled" && (
                    <button
                      className="action-btn cancel-btn"
                      onClick={() => handleCancel(r._id)}
                    >
                      Cancel
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reservation;
