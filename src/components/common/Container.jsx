
export default function Container({
  children,
  size = "default",
  as: Component = "div",
  className = "",
  ...props
}) {
  const sizes = {
    sm: "max-w-3xl",
    default: "max-w-6xl",
    lg: "max-w-[1440px]",
    full: "max-w-none",
  };

  return (
    <Component
      className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${sizes[size] || sizes.default} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
