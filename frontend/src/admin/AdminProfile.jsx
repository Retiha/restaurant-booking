// src/admin/AdminProfile.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const AdminProfile = () => {
  const [profile, setProfile] = useState({});
  const [editing, setEditing] = useState(false);
  const token = localStorage.getItem("adminToken");

  const fetchProfile = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/v1/admin/profile",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setProfile(data.profile || {});
    } catch {
      toast.error("Failed to fetch profile");
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleUpdate = async () => {
    try {
      await axios.put(
        "http://localhost:5000/api/v1/admin/profile",
        profile,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Profile updated!");
      setEditing(false);
    } catch {
      toast.error("Failed to update profile");
    }
  };

  return (
    <div>
      <h2>Admin Profile</h2>
      <div>
        <label>Username:</label>
        <input
          type="text"
          value={profile.username || ""}
          disabled={!editing}
          onChange={(e) => setProfile({ ...profile, username: e.target.value })}
        />
      </div>
      <div>
        <label>Email:</label>
        <input
          type="email"
          value={profile.email || ""}
          disabled={!editing}
          onChange={(e) => setProfile({ ...profile, email: e.target.value })}
        />
      </div>
      {editing ? (
        <button onClick={handleUpdate}>Save</button>
      ) : (
        <button onClick={() => setEditing(true)}>Edit</button>
      )}
    </div>
  );
};

export default AdminProfile;
