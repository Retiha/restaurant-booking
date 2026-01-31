import express from "express";
import { adminLogin, getAllReservations } from "../controller/adminController.js";
import { isAdmin } from "../middlewares/auth.js";
import { Admin } from "../models/admin.js";

const router = express.Router();

// Admin login
router.post("/login", adminLogin);

// Protected route: get all reservations
router.get("/reservations", isAdmin, getAllReservations);

// Temporary: create admin (one-time use)
router.post("/create", async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ success: false, message: "Provide username & password" });
    
    const adminExists = await Admin.findOne({ username });
    if (adminExists) return res.status(400).json({ success: false, message: "Admin already exists" });

    const admin = await Admin.create({ username, password });
    res.status(201).json({ success: true, admin });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
