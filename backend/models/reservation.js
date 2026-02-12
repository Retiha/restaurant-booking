import mongoose from "mongoose";
import validator from "validator";

const reservationSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, "First name is required"],
      minlength: 3,
      maxlength: 30,
    },

    lastName: {
      type: String,
      required: [true, "Last name is required"],
      minlength: 1,
      maxlength: 30,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      validate: [validator.isEmail, "Please enter a valid email"],
    },

    phoneNumber: {
      type: String,
      required: [true, "Phone number is required"],
      minlength: 10,
      maxlength: 15,
    },

    date: {
      type: String,
      required: [true, "Date is required"],
    },

    time: {
      type: String,
      required: [true, "Time is required"],
    },

    seats: {
      type: Number,
      required: [true, "Seats are required"],
      min: 1,
      default: 1, // 🔥 Important for old records
    },

    paymentStatus: {
      type: String,
      default: "pending",
    },

    bookingStatus: {
      type: String,
      default: "pending",
    },
  },
  { timestamps: true }
);

export const Reservation = mongoose.model(
  "Reservation",
  reservationSchema
);
