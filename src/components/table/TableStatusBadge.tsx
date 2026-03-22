export const enum TableStatus {
  Occupied = "occupied",
  Empty = "empty",
  Reserved = "reserved",
}

type TableStatusBadgeProps = {
  status: TableStatus;
};

// Static — does not depend on props or runtime values
const STATUS_MAP: Record<TableStatus, { label: string; className: string }> = {
  [TableStatus.Occupied]: {
    label: "Đang có khách",
    className:
      "bg-[var(--color-primary-light)] text-[var(--color-primary)] border border-[var(--color-primary-light)]",
  },
  [TableStatus.Empty]: {
    label: "Trống",
    className: "bg-[var(--color-ink)] text-white",
  },
  [TableStatus.Reserved]: {
    label: "Đã đặt",
    className:
      "bg-transparent text-[var(--color-body)] border border-[var(--color-border)]",
  },
};

export default function TableStatusBadge({ status }: TableStatusBadgeProps) {
  const { label, className } = STATUS_MAP[status];
  return (
    <span className={`text-[12px] px-3 py-0.5 rounded-full ${className}`}>
      {label}
    </span>
  );
}
