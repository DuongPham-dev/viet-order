import type { IconProps } from "./types";

export function IconTrash({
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
      <rect x="5" y="7" width="14" height="12" rx="2" />
      <path d="M9 11v4M12 11v4M15 11v4M10 7V5a2 2 0 0 1 4 0v2" />
      <path d="M4 7h16" />
    </svg>
  );
}
