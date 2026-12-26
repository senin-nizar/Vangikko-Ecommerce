function Button({ children, ...props }) {
  return (
    <button
      className="w-full rounded-lg bg-lime-btn py-2.5 text-sm font-medium text-ink hover:brightness-95 disabled:opacity-50"
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
