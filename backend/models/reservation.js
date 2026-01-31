import mongoose from "mongoose";
import validator from "validator";

const reservationSchema = new mongoose.Schema({
    firstName: { type: String, required: true, minlength: 3, maxlength: 30 },
    lastName: { type: String, required: true, minlength: 1, maxlength: 30 },
    email: { type: String, required: true, validate: [validator.isEmail, "Please enter a valid email address"] },
    phoneNumber: { type: String, required: true, minlength: 10, maxlength: 15 },
    date: { type: String, required: true },
    time: { type: String, required: true },
    paymentStatus: {type: String,default: "pending"},
    seats: { type: Number, required: true, min: 1 },
});

export const Reservation = mongoose.model("Reservation", reservationSchema);
