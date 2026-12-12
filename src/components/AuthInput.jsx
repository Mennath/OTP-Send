
export default function AuthInput({
  label,
  name,
  type = "text",
  placeholder,
  formik,
}) {
  const hasError =
    formik.touched[name] && formik.errors[name];

  return (
    <div className="space-y-1">
      <label
        htmlFor={name}
        className="block text-sm font-medium text-gray-700"
      >
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={formik.values[name]}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />

      {hasError && (
        <p className="text-sm text-red-500">
          {formik.errors[name]}
        </p>
      )}
    </div>
  );
}
