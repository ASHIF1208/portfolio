const VARIANTS = {
  primary:
    "bg-laravel text-white hover:bg-laravel/90 shadow-lg shadow-laravel/20",
  secondary:
    "border border-border text-text hover:border-react/50 hover:text-react",
  ghost: "text-muted hover:text-text",
};

/** Shared button/link component — renders an <a> when `href` is given. */
export default function Button({
  as: Tag = "a",
  href,
  variant = "primary",
  className = "",
  children,
  ...rest
}) {
  const base =
    "inline-flex items-center gap-2 rounded-lg px-5 py-2.5 font-medium text-sm transition-colors duration-200";
  return (
    <Tag
      href={href}
      className={`${base} ${VARIANTS[variant]} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
