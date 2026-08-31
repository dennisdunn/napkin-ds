import React from "react";

export function Field({ label, hint, error, required = false, htmlFor, children, style, ...rest }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--field-gap)", ...style }} {...rest}>
      {label && (
        <label htmlFor={htmlFor} style={{ font: "var(--type-label)", color: "var(--text-heading)" }}>
          {label}
          {required && <span style={{ color: "var(--pen-red)" }}> *</span>}
        </label>
      )}
      {children}
      {(hint || error) && (
        <span style={{ font: "var(--type-caption)", color: error ? "var(--pen-red)" : "var(--text-muted)" }}>
          {error || hint}
        </span>
      )}
    </div>
  );
}
