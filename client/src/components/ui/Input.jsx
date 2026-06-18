import { forwardRef } from "react";
import clsx from "clsx";

export const Input = forwardRef(function Input({ label, error, className, ...props }, ref) {
  return (
    <label className={clsx("field", className)}>
      {label && <span className="field-label">{label}</span>}
      <input ref={ref} className="field-input" {...props} />
      {error && <small className="field-error">{error}</small>}
    </label>
  );
});

export const Select = forwardRef(function Select({ label, error, children, className, ...props }, ref) {
  return (
    <label className={clsx("field", className)}>
      {label && <span className="field-label">{label}</span>}
      <select ref={ref} className="field-input" {...props}>{children}</select>
      {error && <small className="field-error">{error}</small>}
    </label>
  );
});

export const Textarea = forwardRef(function Textarea({ label, error, className, ...props }, ref) {
  return (
    <label className={clsx("field", className)}>
      {label && <span className="field-label">{label}</span>}
      <textarea ref={ref} className="field-input field-textarea" rows={4} {...props} />
      {error && <small className="field-error">{error}</small>}
    </label>
  );
});
