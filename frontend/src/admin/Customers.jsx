import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const token = localStorage.getItem("adminToken");

  const fetchCustomers = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/v1/admin/customers",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      console.log("Fetched customers:", data.customers); // debug
      setCustomers(data.customers || []);
    } catch (error) {
      toast.error("Failed to fetch customers");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  return (
    <div className="customer-page">
      <h2>Customer List</h2>
      {customers.length === 0 ? (
        <p>No customers found</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Total Reservations</th>
              <th>Last Visit</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c._id}>
                <td>{c.name}</td>
                <td>{c.email}</td>
                <td>{c.phone}</td>
                <td>{c.totalReservations || 0}</td>
                <td>
                  {c.lastVisit
                    ? new Date(c.lastVisit).toLocaleDateString()
                    : "N/A"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Customers;
