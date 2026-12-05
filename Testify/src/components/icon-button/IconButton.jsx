
const IconButton = ({
  icon,
  onClick,
  size = "36px",
  color = "var(--text-content)",
  backgroundColor = "transparent",
  backgroundOnHover = "var(--border)",
  border = "none",
  borderRadius = "50%",
  disabled = false,
  title = "Icon button",
}) => {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      disabled={disabled}
      onClick={onClick}
      style={{
        width: size,
        height: size,
        color,
        backgroundColor,
        border,
        borderRadius,
        "--icon-hover-bg": backgroundOnHover,
      }}
      className="
        inline-flex shrink-0
        items-center justify-center
        outline-none
        cursor-pointer
        transition-all duration-150 ease-in-out
        hover:!bg-[var(--icon-hover-bg)]
        active:!translate-y-[2px]
        disabled:opacity-50
        disabled:cursor-not-allowed
        disabled:pointer-events-none
        focus-visible:ring-2
        focus-visible:ring-primary
        focus-visible:ring-offset-2
      "
    >
      <span className="inline-flex items-center justify-center">
        {icon}
      </span>
    </button>
  );
};

export default IconButton;
