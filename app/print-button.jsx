"use client";

export default function PrintButton({ children, ...props }) {
  return (
    <button {...props} onClick={() => window.print()}>
      {children}
    </button>
  );
}
