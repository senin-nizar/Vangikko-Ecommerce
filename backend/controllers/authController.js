import bcrypt from "bcryptjs";
import crypto from "node:crypto";
import User from "../model/User.js";
import sendOtpEmail from "../utils/sendemail.js";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body || {};
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    let user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) user = new User({ email });
    const otp = crypto.randomInt(100000, 1000000).toString();
    user.name = name;
    user.password = await bcrypt.hash(password, 10);
    user.otp = await bcrypt.hash(otp, 10);
    user.otpExpires = new Date(Date.now() + 5 * 60 * 1000);
    await user.save();

    await sendOtpEmail(user.email, otp);
    res.status(201).json({ message: "OTP sent to your email" });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Registration failed" });
  }
};
export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body || {};
    if (!email || !otp) {
      return res.status(400).json({ message: "Email and OTP are required" });
    }
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(400).json({ message: `No user found for ${email}` });
    }
    if (!user.otp) {
      return res.status(400).json({
        message: user.isVerified
          ? "Already verified, please log in"
          : "No OTP saved, register again",
      });
    }

    if (user.otpExpires < new Date()) {
      return res.status(400).json({ message: "OTP expired, register again" });
    }

    const isMatch = await bcrypt.compare(String(otp), user.otp);
    if (!isMatch) {
      return res.status(400).json({ message: "wrong OTP" });
    }
    user.isVerified = true;
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();
    res.json({ message: "Account verified, you can now login ✅" });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Verification failed" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email adn Password are required" });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    if (!user.isVerified) {
      return res
        .status(403)
        .json({ message: "Please verify your email first" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_USER_SECRET, {
      expiresIn: "7d",
    });
    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Login failed" });
  }
};
