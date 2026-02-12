// src/admin/CustomerTable.jsx
import React from "react";
import "./Table.css";

const CustomerTable = ({ customers, fetchCustomers }) => {
  return (
    <div>
      <table className="table">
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
              <td>{c.firstName} {c.lastName}</td>
              <td>{c.email}</td>
              <td>{c.phone}</td>
              <td>{c.totalReservations}</td>
              <td>{c.lastVisit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerTable;
