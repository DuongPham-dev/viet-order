import type { IconProps } from "./types";

export function IconCustomers({
  size = 20,
  color = "currentColor",
  strokeWidth = 1.5,
  className,
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="7" cy="10" r="3" />
      <circle cx="17" cy="10" r="3" />
      <path d="M2 20c0-2.5 3.5-4 5-4s5 1.5 5 4" />
      <path d="M12 20c0-2.5 3.5-4 5-4s5 1.5 5 4" />
    </svg>
  );
}
