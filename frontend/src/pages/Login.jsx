import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useFormik } from "formik";
import api from "../services/api";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import AuthLayout from "../components/layout/AuthLayout";
import { loginSchema } from "../validation/authSchemas";

function Login() {
  const [error, setError] = useState(""); // the backend's message
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: loginSchema,
    onSubmit: async (values) => {
      setError("");
      try {
        const { data } = await api.post("/auth/login", values);
        // localStorage survives a page refresh; it stores only strings
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        navigate("/");
      } catch (err) {
        setError(err.response?.data?.message || "Something went wrong");
      }
    },
  });

  const fieldProps = (name) => ({
    ...formik.getFieldProps(name),
    error: formik.touched[name] && formik.errors[name],
    onFocus: () => formik.setFieldTouched(name, false, false), // hides the red text
  });

  return (
    <AuthLayout title="Log in" cardTitle="Welcome back">
      <form onSubmit={formik.handleSubmit} noValidate className="space-y-3">
        <Input label="Email" type="email" placeholder="Enter your email" {...fieldProps("email")} />
        <Input label="Password" type="password" placeholder="Enter your password" {...fieldProps("password")} />
        <Link to="/forgot-password" className="block text-right text-sm text-brand">Forgot password?</Link>
        {error && <p className="text-sm text-red-600">{error}</p>}

        <Button type="submit" disabled={formik.isSubmitting}>
          {formik.isSubmitting ? "Signing in..." : "Log in"}
        </Button>

        <p className="text-center text-sm text-gray-600">
          New here? <Link to="/signup" className="font-medium text-brand">Create an account</Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export default Login;