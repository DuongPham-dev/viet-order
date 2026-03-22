import type { IconProps } from "./types";

export default function IconSpinner({
  size = 20,
  color = "currentColor",
  className,
  strokeWidth = 1.5,
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="10"
        cy="10"
        r="8"
        stroke={color}
        strokeWidth={strokeWidth}
        className="opacity-25"
      />
      <path
        fill={color}
        className="opacity-75"
        d="M18 10a8 8 0 01-8 8V18a8 8 0 100-16v2a8 8 0 018 8z"
      />
    </svg>
  );
}
