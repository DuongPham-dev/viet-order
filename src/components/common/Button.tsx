import React from "react";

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
      className={`inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] transition-all duration-150 select-none whitespace-nowrap ${
        variantClasses[variant]
      } ${sizeClasses[size]}${fullWidth && size !== "icon" ? " w-full" : ""}${
        isDisabled ? " opacity-40 cursor-not-allowed pointer-events-none" : ""
      } ${loading ? " opacity-70" : ""} ${className}`}
      onClick={isDisabled ? undefined : onClick}
      disabled={isDisabled}
    >
      {loading && (
        <svg
          className="animate-spin mr-2"
          width={size === "sm" ? 16 : 20}
          height={size === "sm" ? 16 : 20}
          viewBox="0 0 20 20"
          fill="none"
        >
          <circle
            className="opacity-25"
            cx="10"
            cy="10"
            r="8"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M18 10a8 8 0 01-8 8V18a8 8 0 100-16v2a8 8 0 018 8z"
          />
        </svg>
      )}
      {children}
    </button>
  );
}
