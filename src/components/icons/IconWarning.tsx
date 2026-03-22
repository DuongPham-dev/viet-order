import type { IconProps } from "./types";

export function IconWarning({
  size = 20,
  color = "currentColor",
  strokeWidth = 1.5,
  className,
  ...props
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
      {...props}
    >
      <path d="M12 9v4" />
      <circle cx="12" cy="17" r="1" />
      <path d="M10.29 3.86l-8.09 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.8-3.14l-8.09-14a2 2 0 0 0-3.42 0z" />
    </svg>
  );
}
