import clsx from "clsx";

export function Button({ children, variant = "primary", loading, className, ...props }) {
  return (
    <button className={clsx("btn", variant, className)} disabled={loading || props.disabled} {...props}>
      {loading ? "Loading..." : children}
    </button>
  );
}
