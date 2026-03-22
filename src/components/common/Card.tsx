import React from "react";

export interface CardProps {
  variant?: "default" | "highlighted" | "flat";
  padding?: "sm" | "md" | "lg";
  onClick?: () => void;
  className?: string;
  children: React.ReactNode;
}

const variantClasses = {
  default:
    "bg-white border-[1.5px] border-[var(--color-border)] rounded-[var(--radius-lg)]",
  highlighted:
    "bg-white border-[1.5px] border-[var(--color-primary)] rounded-[var(--radius-lg)] shadow-[0_0_0_3px_var(--color-primary-light)]",
  flat: "bg-[var(--color-bg)] rounded-[var(--radius-lg)]",
};

const paddingClasses = {
  sm: "p-3",
  md: "p-4",
  lg: "p-5",
};

export default function Card({
  variant = "default",
  padding = "md",
  onClick,
  className = "",
  children,
}: CardProps) {
  const clickable = typeof onClick === "function";
  return (
    <div
      className={`relative ${variantClasses[variant]} ${paddingClasses[padding]} ${
        clickable
          ? "cursor-pointer transition border-[var(--color-primary)] hover:-translate-y-0.5 hover:shadow-md"
          : ""
      } ${className}`}
      onClick={onClick}
      tabIndex={clickable ? 0 : undefined}
      role={clickable ? "button" : undefined}
    >
      {children}
    </div>
  );
}
