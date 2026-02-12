// src/admin/Menu.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import MenuTable from "./MenuTable";

const Menu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const token = localStorage.getItem("adminToken");

  const fetchMenu = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/v1/admin/menu",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMenuItems(data.menu || []);
    } catch {
      toast.error("Failed to fetch menu items");
    }
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  return (
    <div>
      <h2>Menu Items</h2>
      <MenuTable menuItems={menuItems} />
    </div>
  );
};

export default Menu;
