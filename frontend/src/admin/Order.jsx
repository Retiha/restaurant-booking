// src/admin/Orders.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import OrderTable from "./OrderTable";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const token = localStorage.getItem("adminToken");

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/v1/admin/orders",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setOrders(data.orders || []);
    } catch {
      toast.error("Failed to fetch orders");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div>
      <h2>Orders</h2>
      <OrderTable orders={orders} />
    </div>
  );
};

export default Orders;
