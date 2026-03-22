import { IconQR, IconEye, IconDownload, IconPrint } from "@/components/icons";
import TableStatusBadge, { TableStatus } from "./TableStatusBadge";

type TableCardProps = {
  tableId: string;
  tableNumber: number;
  status: TableStatus;
  selected?: boolean;
  onSelect: () => void;
  onView: () => void;
  onDownload: () => void;
  onPrint: () => void;
};

// Static — does not depend on props or runtime values
const BASE_CLASS =
  "flex flex-col items-center gap-3 p-4 bg-white rounded-[var(--radius-lg)] border-[1.5px] cursor-pointer transition-all duration-150";
const SELECTED_CLASS =
  "border-[var(--color-primary)] shadow-[0_0_0_3px_var(--color-primary-light)]";
const DEFAULT_CLASS =
  "border-[var(--color-border)] hover:border-[var(--color-primary)]";

export default function TableCard({
  tableNumber,
  status,
  selected = false,
  onSelect,
  onView,
  onDownload,
  onPrint,
}: TableCardProps) {
  return (
    <div
      onClick={onSelect}
      className={`${BASE_CLASS} ${selected ? SELECTED_CLASS : DEFAULT_CLASS}`}
    >
      {/* QR placeholder */}
      <div className="w-16 h-16 rounded-[var(--radius-md)] bg-[var(--color-bg)] flex items-center justify-center">
        <IconQR size={32} className="text-[var(--color-muted)]" />
      </div>

      {/* Table number */}
      <span className="text-[20px] font-bold text-[var(--color-ink)]">
        Bàn {tableNumber}
      </span>

      {/* Status badge */}
      <TableStatusBadge status={status} />

      {/* Actions */}
      <div
        className="flex items-center justify-center gap-4 border-t border-[var(--color-border)] pt-3 w-full mt-1"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onView}
          className="text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors"
        >
          <IconEye size={16} />
        </button>
        <button
          onClick={onDownload}
          className="text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors"
        >
          <IconDownload size={16} />
        </button>
        <button
          onClick={onPrint}
          className="text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors"
        >
          <IconPrint size={16} />
        </button>
      </div>
    </div>
  );
}
