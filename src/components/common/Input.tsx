import React from "react";

export interface InputProps {
  type?: "text" | "number" | "email" | "password" | "search";
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  hint?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
}

export default function Input({
  type = "text",
  label,
  placeholder,
  value,
  onChange,
  error,
  hint,
  prefix,
  suffix,
  disabled = false,
  fullWidth = false,
  className = "",
}: InputProps) {
  return (
    <div className={fullWidth ? "w-full" : ""}>
      {label && (
        <label className="block text-[13px] font-semibold text-[var(--color-ink)] mb-1.5">
          {label}
        </label>
      )}
      <div
        className={`relative flex items-center ${fullWidth ? "w-full" : ""}`}
      >
        {prefix && (
          <span className="absolute left-3 flex items-center pointer-events-none">
            {prefix}
          </span>
        )}
        <input
          type={type}
          className={`block w-full border-[1.5px] ${
            error
              ? "border-[var(--color-danger)]"
              : "border-[var(--color-border)] focus:border-[var(--color-primary)]"
          } rounded-[var(--radius-md)] px-3 py-2.5 text-[14px] bg-white placeholder:text-[var(--color-muted)] focus:outline-none focus:ring-0 transition disabled:opacity-40 disabled:cursor-not-allowed ${
            prefix ? "pl-9" : ""
          } ${suffix ? "pr-9" : ""} ${className}`}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
        />
        {suffix && (
          <span className="absolute right-3 flex items-center">{suffix}</span>
        )}
      </div>
      {hint && !error && (
        <div className="text-[11px] text-[var(--color-muted)] mt-1">{hint}</div>
      )}
      {error && (
        <div className="text-[11px] text-[var(--color-danger)] mt-1">
          {error}
        </div>
      )}
    </div>
  );
}
