import { Admin } from "../models/admin.js";
import { Reservation } from "../models/reservation.js";
import ErrorHandler from "../middlewares/error.js";
import jwt from "jsonwebtoken";

// Admin login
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

    // Generate JWT token
    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.status(200).json({
      success: true,
      token,
      admin: { id: admin._id, username: admin.username },
    });
  } catch (error) {
    next(error);
  }
};

// Get all reservations
export const getAllReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find().sort({ date: -1 });
    res.status(200).json({ success: true, reservations });
  } catch (error) {
    next(error);
  }
};
