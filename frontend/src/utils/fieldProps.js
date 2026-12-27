// everything an <Input> needs from Formik
export const fieldProps = (formik, name) => ({
  ...formik.getFieldProps(name),
  error: formik.touched[name] && formik.errors[name],
  onFocus: () => formik.setFieldTouched(name, false, false),
});