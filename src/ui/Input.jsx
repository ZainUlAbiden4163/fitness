const Input = ({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  error,
  icon,
  className = "",
  disabled = false,
  name,
}) => {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-zinc-700">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400">
            {icon}
          </div>
        )}
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          placeholder={placeholder}
          className={`
            w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-zinc-900
            placeholder:text-zinc-400 outline-none transition-all duration-200
            focus:ring-2 focus:ring-zinc-900 focus:border-transparent
            disabled:opacity-40 disabled:cursor-not-allowed
            ${error ? "border-red-400 focus:ring-red-400" : "border-zinc-200"}
            ${icon ? "pl-10" : ""}
          `}
        />
      </div>
      {error && (
        <p className="text-xs text-red-500">{error}</p>
      )}
    </div>
  );
};

export default Input;
