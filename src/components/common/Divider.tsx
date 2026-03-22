import React from "react";

export interface DividerProps {
  orientation?: "horizontal" | "vertical";
  spacing?: "sm" | "md" | "lg";
  className?: string;
}

const spacingMap = {
  sm: "my-2",
  md: "my-3",
  lg: "my-5",
};
const spacingMapV = {
  sm: "mx-2",
  md: "mx-3",
  lg: "mx-5",
};

export default function Divider({
  orientation = "horizontal",
  spacing = "md",
  className = "",
}: DividerProps) {
  if (orientation === "vertical") {
    return (
      <div
        className={`h-full w-px bg-[var(--color-border)] ${spacingMapV[spacing]} ${className}`}
      />
    );
  }
  return (
    <div
      className={`w-full h-px bg-[var(--color-border)] ${spacingMap[spacing]} ${className}`}
    />
  );
}
