import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router";
import { useFormik } from "formik";
import api from "../services/api";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import AuthLayout from "../components/layout/AuthLayout";
import { resetSchema } from "../validation/authSchemas";
import { fieldProps } from "../utils/fieldProps";

function ResetPassword() {
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { email, resetToken } = useLocation().state || {};

  const formik = useFormik({
    initialValues: { newPassword: "", confirmPassword: "" },
    validationSchema: resetSchema,
    onSubmit: async ({ newPassword }) => {
      setError("");
      try {
        await api.post("/auth/reset-password", { email, resetToken, newPassword });
        navigate("/login", { replace: true });
      } catch (err) {
        setError(err.response?.data?.message || "Something went wrong");
      }
    },
  });

  if (!resetToken) return <Navigate to="/forgot-password" replace />;
  return (
    <AuthLayout title="New password" cardTitle="Choose a new password">
      <form onSubmit={formik.handleSubmit} noValidate className="space-y-3">
        <Input
          label="New password"
          type="password"
          {...fieldProps(formik, "newPassword")}
        />
        <Input
          label="Confirm password"
          type="password"
          {...fieldProps(formik, "confirmPassword")}
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <Button type="submit" disabled={formik.isSubmitting}>
          {formik.isSubmitting ? "Saving..." : "Change password"}
        </Button>
      </form>
    </AuthLayout>
  );
}

export default ResetPassword;
