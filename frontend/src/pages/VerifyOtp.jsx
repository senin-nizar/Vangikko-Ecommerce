import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router";
import { useFormik } from "formik";
import api from "../services/api";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import AuthLayout from "../components/layout/AuthLayout";
import { otpSchema } from "../validation/authSchemas";
import { toast } from "react-toastify";



function VerifyOtp() {
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { email, mode } = useLocation().state || {};

  const formik = useFormik({
    initialValues: { otp: "" },
    validationSchema: otpSchema,
    onSubmit: async ({ otp }) => {
      setError("");
      try {
        if (mode === "reset") {
          const { data } = await api.post("/auth/verify-reset-otp", {
            email,
            otp,
          },toast.success("OTP verified successfully. You can now reset your password."));
          
          navigate("/reset-password", {
            state: { email, resetToken: data.resetToken },
          });
        } else {
          await api.post("/auth/verify-otp", { email, otp });
          navigate("/login");
          toast.success("Email verified successfully. You can now log in.");
        }
      } catch (err) {
        setError(err.response?.data?.message || "Something went wrong");
      }
    },
  });

  if (!email) return <Navigate to="/signup" replace />;

  return (
    <AuthLayout title="Verify email" cardTitle="Enter your OTP">
      <form onSubmit={formik.handleSubmit} noValidate className="space-y-3">
        <p className="text-sm text-gray-600">
          We sent a 6-digit code to {email}
        </p>

        <Input
          label="OTP"
          {...formik.getFieldProps("otp")}
          onChange={(e) =>
            formik.setFieldValue("otp", e.target.value.replace(/\D/g, ""))
          }
          error={formik.touched.otp && formik.errors.otp}
          inputMode="numeric"
          maxLength={6}
          placeholder="Enter the 6-digit code"
        />

        {error && <p className="text-sm text-red-600">{error}</p>}

        <Button type="submit" disabled={formik.isSubmitting}>
          {formik.isSubmitting ? "Verifying..." : "Verify"}
        </Button>
      </form>
    </AuthLayout>
  );
}

export default VerifyOtp;
