import { useState } from "react";
import { useNavigate } from "react-router";
import { useFormik } from "formik";
import api from "../services/api";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import AuthLayout from "../components/layout/AuthLayout";
import { signupSchema } from "../validation/authSchemas";
import { toast } from "react-toastify";

function Signup() {
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { name: "", email: "", password: "" },
    validationSchema: signupSchema,
    onSubmit: async (values, helpers) => {
      setError("");
      try {
        await api.post("/auth/register", values);
        navigate("/verify-otp", { state: { email: values.email } });
        toast.success("OTP sent to your email");
      } catch (err) {
        const message = err.response?.data?.message || "Something went wrong";
        if (message === "Email already registered") {
          // false = don't re-run Yup, which would wipe this message
          helpers.setFieldError("email", message);
          helpers.setFieldTouched("email", true, false);
        } else {
          setError(message);
        }
      }
    },
  });

  const fieldError = (name) => formik.touched[name] && formik.errors[name];

  return (
    <AuthLayout title="Create account" cardTitle="Join the neighbourhood">
      <form onSubmit={formik.handleSubmit} noValidate className="space-y-3">
        <Input
          label="Name"
          placeholder="Enter your name"
          {...formik.getFieldProps("name")}
          error={fieldError("name")}
        />
        <Input
          label="Email"
          type="email"
          placeholder="Enter your email"
          {...formik.getFieldProps("email")}
          error={fieldError("email")}
        />
        <Input
          label="Password"
          type="password"
          placeholder="Enter your password"
          {...formik.getFieldProps("password")}
          error={fieldError("password")}
        />

        {error && <p className="text-sm text-red-600">{error}</p>}

        <Button type="submit" disabled={formik.isSubmitting}>
          {formik.isSubmitting ? "Sending OTP..." : "Sign up"}
        </Button>
      </form>
    </AuthLayout>
  );
}

export default Signup;
