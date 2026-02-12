import ErrorHandler from "../middlewares/error.js";
import { Reservation } from "../models/reservation.js";

export const send_reservation = async (req, res, next) => {
  console.log("Incoming reservation:", req.body);

  const { firstName, lastName, email, date, time, phoneNumber, seats } =
    req.body;

  if (
    !firstName ||
    !lastName ||
    !email ||
    !date ||
    !time ||
    !phoneNumber ||
    !seats
  ) {
    return next(new ErrorHandler("Please Fill Full Reservation Form!", 400));
  }

  try {
    await Reservation.create({
      firstName,
      lastName,
      email,
      date,
      time,
      phoneNumber,
      seats,
    });

    res.status(201).json({
      success: true,
      message: "Reservation Sent Successfully!",
    });
  } catch (error) {
    return next(error);
  }
};

export default send_reservation;
