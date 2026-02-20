const Card = ({
  children,
  className = "",
  onClick,
  hover = false,
  padding = "md",
}) => {
  const paddings = {
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
    none: "",
  };

  return (
    <div
      onClick={onClick}
      className={`
        bg-white rounded-2xl border border-zinc-100 shadow-sm
        ${hover ? "hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer" : ""}
        ${paddings[padding]}
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default Card;
