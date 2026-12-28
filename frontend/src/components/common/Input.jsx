import { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

function Input({ label, type = "text", error, ...props }) {
  const [show, setShow] = useState(false); // is the password visible?
  const id = useId(); // connects the label to its input
  const isPassword = type === "password";

  return (
    <div>
      <label htmlFor={id} className="text-sm text-gray-700">{label}</label>

      <div className="relative mt-1">
        <input
          id={id}
          type={isPassword && show ? "text" : type}
          // extra right padding keeps text clear of the eye icon
          className={`w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand focus:outline-none disabled:bg-gray-100 disabled:text-gray-500 ${isPassword ? "pr-10" : ""}`}
          {...props}
        />

        {isPassword && (
          <button
            type="button" // stops it from submitting the form
            onClick={() => setShow(!show)}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>

      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
      
    </div>
  );
}

export default Input;