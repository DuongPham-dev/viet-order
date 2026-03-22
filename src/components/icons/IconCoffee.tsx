import type { IconProps } from "./types";

export function IconCoffee({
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
      <rect x="3" y="8" width="15" height="10" rx="3" />
      <path d="M18 8h1a3 3 0 0 1 0 6h-1" />
      <path d="M8 8V6a2 2 0 0 1 4 0v2" />
    </svg>
  );
}
