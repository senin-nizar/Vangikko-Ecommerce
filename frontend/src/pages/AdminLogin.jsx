import { useState } from "react";
import { useNavigate } from "react-router";
import { useFormik } from "formik";
import api from "../services/api";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import AuthLayout from "../components/layout/AuthLayout";
import { loginSchema } from "../validation/authSchemas"; // same rules as user login
import { fieldProps } from "../utils/fieldProps";

function AdminLogin() {
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: loginSchema,
    onSubmit: async (values) => {
      setError("");
      try {
        const { data } = await api.post("/admin/login", values);
        localStorage.setItem("adminToken", data.token); // separate from the user's
        navigate("/admin", { replace: true });
      } catch (err) {
        setError(err.response?.data?.message || "Something went wrong");
      }
    },
  });

  return (
    <AuthLayout title="Admin" cardTitle="Admin sign in">
      <form onSubmit={formik.handleSubmit} noValidate className="space-y-3">
        <Input label="Email" type="email" {...fieldProps(formik, "email")} />
        <Input label="Password" type="password" {...fieldProps(formik, "password")} />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <Button type="submit" disabled={formik.isSubmitting}>
          {formik.isSubmitting ? "Signing in..." : "Sign in"}
        </Button>
      </form>
    </AuthLayout>
  );
}

export default AdminLogin;