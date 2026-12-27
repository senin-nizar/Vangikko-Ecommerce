import * as yup from "yup";

// the rules for the signup form
export const signupSchema = yup.object({
  name: yup.string().trim().min(3, "Name needs at least 3 letters").required("Name is required"),
  email: yup.string().trim().email("Enter a valid email").required("Email is required"),
  password: yup
    .string()
    .min(8, "Use at least 8 characters")
    .matches(/[A-Za-z]/, "Add at least one letter") // any letter
    .matches(/\d/, "Add at least one number") // any digit
    .required("Password is required"),
});

export const otpSchema = yup.object({
  otp: yup
    .string()
    .matches(/^\d{6}$/, "OTP must be 6 digits") // exactly six numbers
    .required("OTP is required"),
});
export const loginSchema = yup.object({
  email: yup.string().trim().email("Enter a valid email").required("Email is required"),
  password: yup.string().required("Password is required"),
});
export const forgotSchema = yup.object({
  email: yup.string().trim().email("Enter a valid email").required("Email is required"),
});

export const resetSchema = yup.object({
  newPassword: yup.string().min(8, "Use at least 8 characters").required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("newPassword")], "Passwords don't match")
    .required("Confirm your password"),
});