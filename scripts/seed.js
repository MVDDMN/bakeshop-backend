import dotenv from "dotenv";
import { connectDB } from "../src/config/db.config.js";
import User from "../src/models/user.model.js";
import { hashPassword } from "../src/middlewares/hashPassword.js";

dotenv.config();

await connectDB(process.env.MONGO_URI);

const seed = async () => {
    const existingAdmin = await User.findOne({ email: "admin@example.com" });
    if (existingAdmin) {
        console.log("Admin already exists. Skipping seed.");
        return process.exit();
    }

    const admin = {
        name: "Admin",
        email: "admin@example.com",
        password: "123456",
        role: "admin",
    };

    await hashPassword({ body: admin });
    await User.create(admin);
    console.log("Seeded admin user");
    process.exit();
};

seed();