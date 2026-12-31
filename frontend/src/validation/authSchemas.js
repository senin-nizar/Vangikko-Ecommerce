import * as yup from "yup";



const email = yup
  .string()
  .trim()
  // text @ text . at least two letters, so "name@gfg" fails
  .matches(/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/, "Enter a valid email")
  .required("Email is required");


export const signupSchema = yup.object({
  name: yup.string().trim().min(3, "Name needs at least 3 letters").required("Name is required"),
  email: email,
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
  email: email,
  password: yup.string().required("Password is required"),
});
export const forgotSchema = yup.object({
  email: email,});

export const resetSchema = yup.object({
  newPassword: yup.string().min(8, "Use at least 8 characters").required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("newPassword")], "Passwords don't match")
    .required("Confirm your password"),
});
export const profileSchema = yup.object({
  name: yup.string().trim().required("Name is required"),
  phone: yup.string().matches(/^(\d{10})?$/, "Enter a 10-digit number"),
});
export const addressSchema = yup.object({
  label: yup.string().required(),
  fullName: yup.string().trim().required("Name is required"),
  street: yup.string().trim().required("Street is required"),
  city: yup.string().trim().required("City is required"),
  state: yup.string().trim().required("State is required"),
  pincode: yup.string().matches(/^\d{6}$/, "Enter 6 digits").required("Pincode is required"),
});