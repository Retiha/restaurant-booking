import jwt from "jsonwebtoken";
import { Admin } from "../models/admin.js";
import ErrorHandler from "./error.js";

export const isAdmin = async (req, res, next) => {
  const { authorization } = req.headers;

  if (!authorization || !authorization.startsWith("Bearer ")) {
    return next(new ErrorHandler("Unauthorized", 401));
  }

  const token = authorization.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const admin = await Admin.findById(decoded.id);
    if (!admin) return next(new ErrorHandler("Admin not found", 401));

    req.admin = admin; // attach admin to request
    next();
  } catch (error) {
    next(new ErrorHandler("Invalid token", 401));
  }
};
