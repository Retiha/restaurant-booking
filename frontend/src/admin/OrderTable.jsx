// src/admin/OrderTable.jsx
import React from "react";
import "./Table.css";

const OrderTable = ({ orders, fetchOrders }) => {
  return (
    <div>
      <table className="table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Total</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o._id}>
              <td>{o._id}</td>
              <td>{o.customerName}</td>
              <td>₹{o.total}</td>
              <td>{o.status}</td>
              <td>{o.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrderTable;
