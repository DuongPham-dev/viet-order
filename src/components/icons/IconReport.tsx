import type { IconProps } from "./types";

export function IconReport({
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
      <rect x="4" y="4" width="16" height="16" rx="2" fill="none" />
      <path d="M8 16v-4M12 16v-7M16 16v-2" />
    </svg>
  );
}
