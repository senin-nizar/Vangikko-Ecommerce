import { useState } from "react";
import { useOutletContext } from "react-router";
import { useFormik } from "formik";
import api from "../../services/api";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import SectionCard from "../../components/common/SectionCard";
import { profileSchema } from "../../validation/authSchemas";
import { fieldProps } from "../../utils/fieldProps";
import { toast } from "react-toastify";

function PersonalDetails() {
  const { user, setUser } = useOutletContext(); 
  const [message, setMessage] = useState("");

  const formik = useFormik({
    initialValues: { name: user.name, phone: user.phone || "" },
    validationSchema: profileSchema,
    onSubmit: async (values) => {
      setMessage("");
      try {
        await api.put("/user/profile", values);
        setUser({ ...user, ...values });
        toast.success("Profile updated successfully ✅");
      } catch (err) {
        toast.error(err.response?.data?.message || "Something went wrong ❗");
      }
    },
  });

  return (
    <SectionCard title="Manage Personal details ">
      <form onSubmit={formik.handleSubmit} noValidate className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Full name" {...fieldProps(formik, "name")} />
          <Input label="Email address" value={user.email} disabled />
          <Input label="Phone number" inputMode="numeric" maxLength={10} {...fieldProps(formik, "phone")} />
        </div>

        {message && <p className="text-sm text-brand">{message}</p>}

        <div className="w-40">
          <Button type="submit" disabled={formik.isSubmitting}>
            {formik.isSubmitting ? "Saving..." : "Save changes"}
          </Button>
        </div>
      </form>
    </SectionCard>
  );
}

export default PersonalDetails;


