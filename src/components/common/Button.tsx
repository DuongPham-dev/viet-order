import React from "react";
import { IconSpinner } from "../icons";

export interface ButtonProps {
  variant?: "primary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg" | "icon";
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
}

const variantClasses = {
  primary:
    "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)]",
  outline:
    "border border-[var(--color-primary)] text-[var(--color-primary)] bg-transparent hover:bg-[var(--color-primary-light)]",
  ghost:
    "bg-transparent text-[var(--color-body)] hover:bg-[var(--color-border)]",
  danger: "bg-[var(--color-danger)] text-white",
};

const sizeClasses = {
  sm: "px-3 py-1.5 text-[12px] font-semibold",
  md: "px-4 py-2 text-[13px] font-semibold",
  lg: "px-5 py-3 text-[14px] font-semibold",
  icon: "w-9 h-9 p-0 flex items-center justify-center rounded-full",
};

export default function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  fullWidth = false,
  children,
  onClick,
  type = "button",
  className = "",
}: ButtonProps) {
  const isDisabled = disabled || loading;
  return (
    <button
      type={type}
      className={`cursor-pointer inline-flex items-center justify-center gap-2 rounded-md transition-all duration-150 select-none whitespace-nowrap ${
        variantClasses[variant]
      } ${sizeClasses[size]}${fullWidth && size !== "icon" ? " w-full" : ""}${
        isDisabled ? " opacity-40 cursor-not-allowed pointer-events-none" : ""
      } ${loading ? " opacity-70" : ""} ${className}`}
      onClick={isDisabled ? undefined : onClick}
      disabled={isDisabled}
    >
      {loading && (
        <IconSpinner
          size={size === "sm" ? 16 : 20}
          className="animate-spin mr-2"
        />
      )}
      {children}
    </button>
  );
}
