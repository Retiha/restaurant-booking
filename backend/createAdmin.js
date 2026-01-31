import dotenv from "dotenv";
import mongoose from "mongoose";
import { Admin } from "./models/admin.js";

dotenv.config({ path: "./config/config.env" });

const dbConnection = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.log("Error connecting to MongoDB:", error);
    process.exit(1);
  }
};

const createAdmin = async () => {
  await dbConnection();

  const adminExists = await Admin.findOne({ username: "retiha.c" });
  if (adminExists) {
    console.log("Admin already exists!");
    process.exit();
  }

  try {
    const admin = await Admin.create({
      username: "retiha.c",
      password: "123456",
    });
    console.log("Admin created successfully:", admin.username);
    process.exit();
  } catch (error) {
    console.log("Error creating admin:", error);
    process.exit(1);
  }
};

createAdmin();
