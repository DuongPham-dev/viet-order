import React from "react";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  label?: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
}

export default function Select({
  label,
  options,
  value,
  onChange,
  placeholder,
  error,
  disabled = false,
  fullWidth = false,
  className = "",
}: SelectProps) {
  return (
    <div className={fullWidth ? "w-full" : ""}>
      {label && (
        <label className="block text-[13px] font-semibold text-[var(--color-ink)] mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          className={`block w-full border-[1.5px] ${
            error
              ? "border-[var(--color-danger)]"
              : "border-[var(--color-border)] focus:border-[var(--color-primary)]"
          } rounded-[var(--radius-md)] px-3 py-2.5 text-[14px] bg-white appearance-none focus:outline-none focus:ring-0 transition disabled:opacity-40 disabled:cursor-not-allowed ${className}`}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-muted)]">
          <svg width="18" height="18" fill="none" viewBox="0 0 20 20">
            <path
              d="M6 8l4 4 4-4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
      {error && (
        <div className="text-[11px] text-[var(--color-danger)] mt-1">
          {error}
        </div>
      )}
    </div>
  );
}
