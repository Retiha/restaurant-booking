// backend/routes/adminRoutes.js
import express from "express";
import {
  adminLogin,
  getAllReservations,
  getDashboardStats,
  cancelReservation,
  confirmReservation,
  getAllCustomers,
} from "../controllers/adminController.js";
import { isAdmin } from "../middlewares/auth.js";

const router = express.Router();

// =============================
// ADMIN LOGIN
// =============================
router.post("/login", adminLogin);

// =============================
// CUSTOMERS
// =============================
router.get("/customers", isAdmin, getAllCustomers);

// =============================
// RESERVATIONS
// =============================
router.get("/reservations", isAdmin, getAllReservations);
router.put("/reservations/cancel/:id", isAdmin, cancelReservation);
router.put("/reservations/confirm/:id", isAdmin, confirmReservation);

// =============================
// DASHBOARD STATS
// =============================
router.get("/dashboard", isAdmin, getDashboardStats);

export default router;
