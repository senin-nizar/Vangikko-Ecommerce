import { useFormik } from "formik";
import Input from "./common/Input";
import Button from "./common/Button";
import { addressSchema } from "../validation/authSchemas";
import { fieldProps } from "../utils/fieldProps";

const fields = { fullName: "Full name", phone: "Phone", street: "Street", city: "City", state: "State", pincode: "Pincode" };

function AddressForm({ address, onSave }) {
  const formik = useFormik({
    // start with each field's saved value, or empty for a new address
    initialValues: {
      label: address?.label || "Home",
      ...Object.fromEntries(Object.keys(fields).map((key) => [key, address?.[key] || ""])),
    },
    validationSchema: addressSchema,
    onSubmit: (values) => onSave(values),
  });

  return (
    <form onSubmit={formik.handleSubmit} noValidate className="grid gap-3 sm:grid-cols-2">
      <label className="text-sm text-gray-700 sm:col-span-2">
        Save as
        <select {...formik.getFieldProps("label")} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2">
          <option>Home</option>
          <option>Work</option>
          <option>Other</option>
        </select>
      </label>

      {Object.entries(fields).map(([name, label]) => (
        <Input key={name} label={label} {...fieldProps(formik, name)} />
      ))}

      <div className="sm:col-span-2">
        <Button type="submit" disabled={formik.isSubmitting}>Save address</Button>
      </div>
    </form>
  );
}

export default AddressForm;     