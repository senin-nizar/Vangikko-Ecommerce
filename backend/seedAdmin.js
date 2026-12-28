import "dotenv/config";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Admin from "./model/Admin.js";

await connectDB();

const email = process.env.ADMIN_EMAIL.toLowerCase();

if(await Admin.findOne({ email })) {
  console.log("Admin already exists");
  process.exit(0);
}
else{
    const password = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
    await Admin.create({ email, password });
    console.log("Admin created successfully");
}

await mongoose.disconnect();