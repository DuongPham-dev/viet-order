import React from "react";

export interface BadgeProps {
  variant: "primary" | "success" | "warning" | "danger" | "neutral" | "purple";
  size?: "sm" | "md";
  children: React.ReactNode;
  className?: string;
}

const variantClasses = {
  primary:
    "bg-[var(--color-primary-light)] text-[var(--color-primary-dark)] border border-[var(--color-primary-light)]",
  success: "bg-[#ECFDF5] text-[#065F46] border border-[#ECFDF5]",
  warning: "bg-[#FFFBEB] text-[#92400E] border border-[#FFFBEB]",
  danger: "bg-[#FEF2F2] text-[#991B1B] border border-[#FEF2F2]",
  neutral:
    "bg-[var(--color-border)] text-[var(--color-body)] border border-[var(--color-border)]",
  purple: "bg-[#F5F3FF] text-[#4C1D95] border border-[#F5F3FF]",
};

const sizeClasses = {
  sm: "text-[9px] px-1.5 py-0.5 font-bold uppercase tracking-wider",
  md: "text-[11px] px-2 py-0.5 font-semibold",
};

export default function Badge({
  variant,
  size = "md",
  children,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-block rounded-[var(--radius-sm)] ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {children}
    </span>
  );
}
