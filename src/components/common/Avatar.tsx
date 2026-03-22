// Removed unused React import

export interface AvatarProps {
  name: string;
  src?: string;
  size?: "sm" | "md" | "lg";
  role?: string;
  className?: string;
}

const sizeMap = {
  sm: "w-7 h-7 text-[10px]",
  md: "w-9 h-9 text-[13px]",
  lg: "w-11 h-11 text-[15px]",
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

export default function Avatar({
  name,
  src,
  size = "md",
  role,
  className = "",
}: AvatarProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span
        className={`inline-flex items-center justify-center ${sizeMap[size]} rounded-full font-semibold bg-linear-to-br from-primary to-primary-hover text-white overflow-hidden`}
      >
        {src ? (
          <img
            src={src}
            alt={name}
            className="object-cover w-full h-full rounded-full"
          />
        ) : (
          getInitials(name)
        )}
      </span>
      {role && (
        <span className="flex flex-col">
          <span className="text-[13px] font-semibold text-ink leading-tight">
            {name}
          </span>
          <span className="text-[11px] text-muted leading-tight">{role}</span>
        </span>
      )}
    </div>
  );
}
