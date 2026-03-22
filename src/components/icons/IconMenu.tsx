import type { IconProps } from "./types";

export function IconMenu({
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
      <path d="M4 7h16M4 12h16M4 17h16" />
      <path d="M8 3l1.5 2.5M14.5 3L16 5.5" />
      <rect
        x="6"
        y="17"
        width="12"
        height="2"
        rx="1"
        fill={color}
        stroke="none"
      />
    </svg>
  );
}
