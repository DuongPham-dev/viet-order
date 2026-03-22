import { IconQR, IconEye, IconDownload, IconPrint } from "@/components/icons";
import TableStatusBadge, { TableStatus } from "./TableStatusBadge";

type TableCardProps = {
  tableId: string;
  tableNumber: number;
  status: TableStatus;
  selected?: boolean;
  onSelect: (tableId: string) => void;
};

// Static — does not depend on props or runtime values
const BASE_CLASS =
  "flex flex-col items-center gap-3 p-4 bg-white rounded-[var(--radius-lg)] border-[1.5px] cursor-pointer transition-all duration-150";
const SELECTED_CLASS =
  "border-[var(--color-primary)] shadow-[0_0_0_3px_var(--color-primary-light)]";
const DEFAULT_CLASS =
  "border-[var(--color-border)] hover:border-[var(--color-primary)]";

export default function TableCard({
  tableId,
  tableNumber,
  status,
  selected = false,
  onSelect,
}: TableCardProps) {
  return (
    <div
      onClick={() => onSelect(tableId)}
      className={`${BASE_CLASS} ${selected ? SELECTED_CLASS : DEFAULT_CLASS}`}
    >
      {/* QR placeholder */}
      <div className="w-16 h-16 rounded-md bg-bg flex items-center justify-center">
        <IconQR size={32} className="text-muted" />
      </div>

      {/* Table number */}
      <span className="text-h1 font-bold text-ink">Bàn {tableNumber}</span>

      {/* Status badge */}
      <TableStatusBadge status={status} />

      {/* Actions */}
      {/* Actions — visual only, no click handlers */}
      <div className="flex items-center justify-center gap-4 border-t border-border pt-3 w-full mt-1">
        <IconEye size={16} className="text-muted" />
        <IconDownload size={16} className="text-muted" />
        <IconPrint size={16} className="text-muted" />
      </div>
    </div>
  );
}
