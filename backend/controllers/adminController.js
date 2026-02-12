// backend/controllers/adminController.js
import { Admin } from "../models/admin.js";
import { Reservation } from "../models/reservation.js";
import { Customer } from "../models/customer.js";
import ErrorHandler from "../middlewares/error.js";
import jwt from "jsonwebtoken";

// ============================
// ADMIN LOGIN
// ============================
export const adminLogin = async (req, res, next) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return next(new ErrorHandler("Please provide username and password", 400));
  }

  try {
    const admin = await Admin.findOne({ username });
    if (!admin) return next(new ErrorHandler("Invalid credentials", 401));

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) return next(new ErrorHandler("Invalid credentials", 401));

    const token = jwt.sign(
      { id: admin._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      success: true,
      token,
      admin: {
        id: admin._id,
        username: admin.username,
      },
    });
  } catch (error) {
    next(error);
  }
};

// ============================
// GET ALL CUSTOMERS
// ============================
export const getAllCustomers = async (req, res, next) => {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      customers,
    });
  } catch (error) {
    next(error);
  }
};

// ============================
// GET ALL RESERVATIONS
// ============================
export const getAllReservations = async (req, res, next) => {
  try {
    const { status, startDate, endDate } = req.query;

    let filter = {};

    if (status) filter.bookingStatus = status;

    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }

    const reservations = await Reservation.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      reservations,
    });
  } catch (error) {
    next(error);
  }
};

// ============================
// CANCEL RESERVATION
// ============================
export const cancelReservation = async (req, res, next) => {
  try {
    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) return next(new ErrorHandler("Reservation not found", 404));

    if (reservation.bookingStatus === "cancelled") {
      return next(new ErrorHandler("Reservation already cancelled", 400));
    }

    reservation.bookingStatus = "cancelled";
    await reservation.save();

    res.status(200).json({
      success: true,
      message: "Reservation cancelled successfully",
      reservation,
    });
  } catch (error) {
    next(error);
  }
};

// ============================
// CONFIRM RESERVATION
// ============================
export const confirmReservation = async (req, res, next) => {
  try {
    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) return next(new ErrorHandler("Reservation not found", 404));

    reservation.bookingStatus = "confirmed";
    await reservation.save();

    res.status(200).json({
      success: true,
      message: "Reservation confirmed successfully",
      reservation,
    });
  } catch (error) {
    next(error);
  }
};

// ============================
// DASHBOARD STATS
// ============================
export const getDashboardStats = async (req, res, next) => {
  try {
    const totalReservations = await Reservation.countDocuments();

    const confirmedReservations = await Reservation.countDocuments({
      $or: [{ bookingStatus: "confirmed" }, { bookingStatus: { $exists: false } }],
    });

    const cancelledReservations = await Reservation.countDocuments({
      bookingStatus: "cancelled",
    });

    const revenueData = await Reservation.aggregate([
      {
        $match: {
          $or: [
            { bookingStatus: "confirmed" },
            { bookingStatus: { $exists: false } },
          ],
        },
      },
      {
        $group: {
          _id: null,
          totalSeats: { $sum: "$seats" },
        },
      },
    ]);

    const totalSeats = revenueData.length ? revenueData[0].totalSeats : 0;
    const totalRevenue = totalSeats * 500;

    res.status(200).json({
      success: true,
      stats: {
        totalReservations,
        confirmedReservations,
        cancelledReservations,
        totalRevenue,
      },
    });
  } catch (error) {
    next(error);
  }
};
