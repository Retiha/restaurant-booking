import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const ReservationTable = () => {
  const [reservations, setReservations] = useState([]);

  const fetchReservations = async () => {
    try {
      const token = localStorage.getItem("adminToken");
      const { data } = await axios.get(
        "http://localhost:5000/api/v1/admin/reservations",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setReservations(data.reservations);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch data");
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const handleCancel = async (id) => {
    try {
      // Call backend route to cancel booking (we'll create this later)
      toast.success("Reservation canceled!");
      setReservations(reservations.filter((r) => r._id !== id));
    } catch (error) {
      toast.error("Failed to cancel");
    }
  };

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Date</th>
          <th>Time</th>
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
              <button onClick={() => handleCancel(r._id)}>Cancel</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ReservationTable;
