import bcrypt from "bcryptjs";
import crypto from "node:crypto";
import User from "../model/User.js";
import sendOtpEmail from "../utils/sendemail.js";
import jwt from "jsonwebtoken";
import checkEmail from "../utils/checkEmail.js";

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body || {};
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const emailError = checkEmail(String(email).toLowerCase().trim());
    if (emailError) return res.status(400).json({ message: emailError });

    // same rules as Yup, so Postman can't skip them
    if (
      password.length < 8 ||
      !/[A-Za-z]/.test(password) ||
      !/\d/.test(password)
    ) {
      return res
        .status(400)
        .json({
          message: "Password needs 8+ characters, a letter and a number",
        });
    }
    const normalizedEmail = String(email).toLowerCase().trim();
    let user = await User.findOne({ email: normalizedEmail });
    if (user?.isVerified) {
      return res.status(409).json({ message: "Email already registered" });
    }
    if (!user) user = new User({ email: normalizedEmail });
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
    // reached only after the password matched, so it's safe to send a code
    if (!user.isVerified) {
      const otp = crypto.randomInt(100000, 1000000).toString();
      user.otp = await bcrypt.hash(otp, 10);
      user.otpExpires = new Date(Date.now() + 5 * 60 * 1000);
      await user.save();
      await sendOtpEmail(user.email, otp);
      return res
        .status(403)
        .json({
          message: "Verify your email. We sent you an OTP",
          needsVerification: true,
        });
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
export const forgotPassword = async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    if (!email) return res.status(400).json({ message: "Email is required" });
    const user = await User.findOne({ email, isVerified: true });
    if (!user)
      return res
        .status(404)
        .json({ message: "No verified user found with this email" });

    const otp = crypto.randomInt(100000, 1000000).toString();
    user.otp = await bcrypt.hash(otp, 10);
    user.otpExpires = new Date(Date.now() + 5 * 60 * 1000);
    await user.save();
    await sendOtpEmail(user.email, otp);
    res.json({ message: "OTP sent to your email for password reset" });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Failed to send OTP for password reset" });
  }
};
export const verifyResetOtp = async (req, res) => {
  try {
    const { email, otp } = req.body || {};
    const user = await User.findOne({ email: email?.trim().toLowerCase() });

    if (
      !user?.otp ||
      !user?.otpExpires ||
      user.otpExpires < new Date() ||
      !(await bcrypt.compare(String(otp), user.otp))
    ) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }
    const resetToken = crypto.randomBytes(32).toString("hex");
    user.resetToken = await bcrypt.hash(resetToken, 10);
    user.resetTokenExpires = new Date(Date.now() + 15 * 60 * 1000);
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();
    res.status(200).json({ message: "OTP verified successfully", resetToken });
  } catch (error) {
    console.error(error.message);
    res
      .status(500)
      .json({ message: "Failed to verify OTP for password reset" });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { email, resetToken, newPassword } = req.body || {};
    const user = await User.findOne({ email: email?.trim().toLowerCase() });
    if (
      !user?.resetToken ||
      !user?.resetTokenExpires ||
      user.resetTokenExpires < new Date() ||
      !(await bcrypt.compare(resetToken, user.resetToken))
    ) {
      return res
        .status(400)
        .json({
          message: "Reset session expired or invalid, please request a new OTP",
        });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    user.resetToken = undefined;
    user.resetTokenExpires = undefined;
    await user.save();
    res.json({
      message:
        "Password reset successful, you can now login with your new password",
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Failed to reset password" });
  }
};


