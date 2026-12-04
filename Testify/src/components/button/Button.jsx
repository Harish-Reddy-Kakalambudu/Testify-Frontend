
const Button = ({
  title,
  icon,
  height = "38px",
  width = "auto",
  padding = "0 16px",
  color = "white",
  backgroundColor = "var(--primary)",
  backgroundOnHover = "var(--primary-hover)",
  border = "none",
  borderRadius = "6px",
  disabled = false,
  onClick,
}) => {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      style={{
        height,
        width,
        padding,
        color,
        backgroundColor,
        border,
        borderRadius,
        "--button-hover-bg": backgroundOnHover,
      }}
      className="
        inline-flex items-center justify-center gap-2
        text-[13px] font-semibold leading-none
        whitespace-nowrap outline-none
        transition-colors duration-150 ease-in-out
        hover:!bg-[var(--button-hover-bg)]
        active:translate-y-px
        disabled:cursor-not-allowed
        disabled:opacity-50
        disabled:pointer-events-none
      "
    >
      {icon && (
        <span className="inline-flex items-center justify-center">
          {icon}
        </span>
      )}

      {title && <span>{title}</span>}
    </button>
  );
};

export default Button;
