import React from "react";

export interface TextareaProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  error?: string;
  hint?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
}

export default function Textarea({
  label,
  placeholder,
  value,
  onChange,
  rows = 3,
  error,
  hint,
  disabled = false,
  fullWidth = false,
  className = "",
}: TextareaProps) {
  return (
    <div className={fullWidth ? "w-full" : ""}>
      {label && (
        <label className="block text-[13px] font-semibold text-[var(--color-ink)] mb-1.5">
          {label}
        </label>
      )}
      <textarea
        className={`block w-full border-[1.5px] ${
          error
            ? "border-[var(--color-danger)]"
            : "border-[var(--color-border)] focus:border-[var(--color-primary)]"
        } rounded-[var(--radius-md)] px-3 py-2.5 text-[14px] bg-white placeholder:text-[var(--color-muted)] focus:outline-none focus:ring-0 transition resize-none min-h-[40px] disabled:opacity-40 disabled:cursor-not-allowed ${className}`}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        disabled={disabled}
        style={{ minHeight: `${rows * 1.5}em` }}
      />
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
