import clsx from "clsx";

const variants = {
  success: "badge-success",
  warning: "badge-warning",
  danger: "badge-danger",
  primary: "badge-primary",
  muted: "badge-muted",
};

export function Badge({ children, variant = "muted" }) {
  return <span className={clsx("badge", variants[variant])}>{children}</span>;
}
