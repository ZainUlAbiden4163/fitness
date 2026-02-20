const Select = ({
  label,
  value,
  onChange,
  options = [],
  placeholder = "Select an option",
  error,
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
      <select
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`
          w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-zinc-900
          outline-none transition-all duration-200 cursor-pointer
          focus:ring-2 focus:ring-zinc-900 focus:border-transparent
          disabled:opacity-40 disabled:cursor-not-allowed
          ${error ? "border-red-400 focus:ring-red-400" : "border-zinc-200"}
        `}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="text-xs text-red-500">{error}</p>
      )}
    </div>
  );
};

export default Select;
