// Removed unused React import

export interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  color?: "primary" | "white" | "muted";
  className?: string;
}

const sizeMap = {
  sm: 16,
  md: 20,
  lg: 32,
};
const colorMap = {
  primary: "stroke-[var(--color-primary)]",
  white: "stroke-white",
  muted: "stroke-[var(--color-muted)]",
};

export default function Spinner({
  size = "md",
  color = "primary",
  className = "",
}: SpinnerProps) {
  const s = sizeMap[size];
  return (
    <svg
      className={`animate-spin ${colorMap[color]} ${className}`}
      width={s}
      height={s}
      viewBox="0 0 20 20"
      fill="none"
    >
      <circle
        className="opacity-25"
        cx="10"
        cy="10"
        r="8"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M18 10a8 8 0 01-8 8V18a8 8 0 100-16v2a8 8 0 018 8z"
      />
    </svg>
  );
}
