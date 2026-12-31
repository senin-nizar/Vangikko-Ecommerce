import { useState } from "react";
import { useNavigate } from "react-router";
import { useFormik } from "formik";
import api from "../services/api";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import AuthLayout from "../components/layout/AuthLayout";
import { forgotSchema } from "../validation/authSchemas";
import { fieldProps } from "../utils/fieldProps";
import { toast } from "react-toastify";

function ForgotPassword() {
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { email: "" },
    validationSchema: forgotSchema,
    onSubmit: async ({ email }) => {
      setError("");
      try {
        await api.post("/auth/forgot-password", { email });
        toast.success("OTP sent to your email");
        navigate("/verify-otp", { state: { email, mode: "reset" } });
      } catch (err) {
        setError(err.response?.data?.message || "Something went wrong");
      }
    },
  });

  return (
    <AuthLayout title="Forgot password" cardTitle="Reset your password">
      <form onSubmit={formik.handleSubmit} noValidate className="space-y-3">
        <Input label="Email" type="email" placeholder="Enter your email" {...fieldProps(formik, "email")} />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <Button type="submit" disabled={formik.isSubmitting}>
          {formik.isSubmitting ? "Sending OTP..." : "Send OTP"}
        </Button>
      </form>
    </AuthLayout>
  );
}

export default ForgotPassword;