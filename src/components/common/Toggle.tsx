import React from "react";

export interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  className?: string;
}

export default function Toggle({
  checked,
  onChange,
  disabled = false,
  label,
  className = "",
}: ToggleProps) {
  return (
    <label
      className={`inline-flex items-center gap-2 select-none ${disabled ? "opacity-40" : ""} ${className}`}
    >
      <span
        className={`relative w-10 h-6 flex-shrink-0 rounded-full transition-colors duration-200 ${
          checked ? "bg-[var(--color-primary)]" : "bg-[var(--color-border)]"
        }`}
      >
        <span
          className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${
            checked ? "translate-x-4" : ""
          }`}
        />
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          disabled={disabled}
          className="opacity-0 w-0 h-0 absolute"
          tabIndex={-1}
        />
      </span>
      {label && (
        <span className="text-[14px] text-[var(--color-ink)]">{label}</span>
      )}
    </label>
  );
}
