
import { forwardRef } from "react";
import { LoaderCircle } from "lucide-react";

const variants = {
  primary:
    "bg-gold text-[#171717] shadow-gold hover:bg-gold-light active:scale-[0.98]",
  secondary:
    "bg-surface-secondary text-foreground hover:bg-surface-tertiary active:scale-[0.98]",
  outline:
    "border border-border bg-transparent text-foreground hover:border-gold/50 hover:bg-gold/5",
  ghost:
    "bg-transparent text-muted hover:bg-surface-secondary hover:text-foreground",
  danger:
    "bg-danger/10 text-danger hover:bg-danger/20",
  dark:
    "bg-[#191a1d] text-white hover:bg-[#292b30]",
};

const sizes = {
  xs: "min-h-8 gap-1.5 px-3 text-xs",
  sm: "min-h-9 gap-2 px-3.5 text-xs",
  md: "min-h-11 gap-2.5 px-5 text-sm",
  lg: "min-h-[52px] gap-2.5 px-6 text-sm",
  icon: "h-10 w-10",
};

const Button = forwardRef(function Button(
  {
    children,
    variant = "primary",
    size = "md",
    icon: Icon,
    iconRight: IconRight,
    loading = false,
    disabled = false,
    fullWidth = false,
    className = "",
    type = "button",
    ...props
  },
  ref
) {
  const isDisabled = disabled || loading;

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      className={[
        "inline-flex shrink-0 items-center justify-center rounded-xl font-semibold",
        "transition-all duration-200 ease-smooth",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:pointer-events-none disabled:opacity-50",
        variants[variant] || variants.primary,
        sizes[size] || sizes.md,
        fullWidth ? "w-full" : "",
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <LoaderCircle size={16} className="animate-spin" />
      ) : Icon ? (
        <Icon size={16} strokeWidth={2} />
      ) : null}

      {children && <span>{children}</span>}

      {!loading && IconRight && <IconRight size={16} strokeWidth={2} />}
    </button>
  );
});

export default Button;
