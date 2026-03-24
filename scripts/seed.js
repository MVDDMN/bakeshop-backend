import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../src/models/user.model.js";

dotenv.config();
mongoose.connect(process.env.MONGO_URI);

const seed = async () => {
    await User.create({ name: "Admin", email: "admin@example.com", password: "123456", role: "admin" });
    console.log("Seeded admin user successfully");
    process.exit();
};

seed();