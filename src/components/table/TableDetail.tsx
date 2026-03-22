import { TableStatus } from "./TableStatusBadge";
import TableStatusBadge from "./TableStatusBadge";
import QRCodePreview from "./QRCodePreview";
import { IconQR, IconClose } from "@/components/icons";
import { formatPrice } from "@/utils/format";
import { Button, Badge, Divider } from "@/components/common";

type CurrentOrderItem = {
  name: string;
  quantity: number;
  price: number;
};

type CurrentOrder = {
  orderId: string;
  createdAt: string;
  status: string;
  items: CurrentOrderItem[];
  total: number;
};

type TableDetailProps = {
  tableNumber: number;
  status: TableStatus;
  qrValue: string;
  totalOrdersToday: number;
  revenueToday: number;
  currentOrder?: CurrentOrder;
  onDownload: () => void;
  onPrintBill: () => void;
  onReset: () => void;
  onClose: () => void;
};

const PANEL_BASE =
  "flex flex-col overflow-y-auto py-5 bg-white border-l border-[var(--color-border)]";
const PANEL_DESKTOP = "w-[320px] h-full";
const PANEL_MOBILE = "fixed inset-0 z-50 sm:relative sm:inset-auto sm:z-auto";

export default function TableDetail({
  tableNumber,
  status,
  qrValue,
  totalOrdersToday,
  revenueToday,
  currentOrder,
  onDownload,
  onPrintBill,
  onReset,
  onClose,
}: TableDetailProps) {
  return (
    <aside className={`${PANEL_BASE} ${PANEL_DESKTOP} ${PANEL_MOBILE}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <span className="text-price font-bold">
            Chi tiết bàn {tableNumber}
          </span>
          <TableStatusBadge status={status} />
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="flex sm:hidden p-1 ml-2"
          onClick={onClose}
        >
          <IconClose size={18} />
        </Button>
      </div>

      {/* QR Preview */}
      <div className="mx-4 my-4 rounded-(--radius-lg) bg-bg aspect-square flex items-center justify-center">
        {qrValue ? (
          <QRCodePreview value={qrValue} />
        ) : (
          <IconQR size={80} className="text-muted" />
        )}
      </div>

      {/* Stats rows */}
      <div className="px-4 py-3 border-b border-border">
        <div className="flex justify-between text-[13px] mb-1">
          <span className="text-body">Tổng đơn hôm nay</span>
          <span className="font-semibold text-ink">{totalOrdersToday}</span>
        </div>
        <div className="flex justify-between text-[13px]">
          <span className="text-body">Doanh thu</span>
          <span className="font-semibold text-ink">
            {formatPrice(revenueToday)}
          </span>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex flex-col gap-2 p-4 border-b border-border">
        {/* In bill — action chính, đặt lên đầu */}
        <Button
          variant="primary"
          size="lg"
          fullWidth
          disabled={status !== TableStatus.Occupied || !currentOrder}
          onClick={onPrintBill}
        >
          In bill
        </Button>

        {/* Tải QR — action phụ */}
        <Button variant="outline" size="lg" fullWidth onClick={onDownload}>
          Tải QR
        </Button>

        <Button variant="danger" size="lg" fullWidth onClick={onReset}>
          Reset QR link
        </Button>
      </div>

      {/* Current order section */}
      {currentOrder && (
        <>
          <div className="text-[13px] font-semibold px-4 pt-4">
            Đơn hàng hiện tại
          </div>
          <div className="mx-4 mt-2 p-3 rounded-md border border-border">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[13px]">
                {currentOrder.orderId}
              </span>
              <Badge variant="success" size="md">
                {currentOrder.status}
              </Badge>
            </div>
            <div className="text-[11px] text-muted mt-0.5">
              {currentOrder.createdAt}
            </div>
            <div className="my-2">
              {currentOrder.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-[12px]">
                  <span>
                    <span className="text-primary font-semibold mr-1">
                      {item.quantity}x
                    </span>
                    {item.name}
                  </span>
                  <span>{formatPrice(item.price)}</span>
                </div>
              ))}
            </div>
            <Divider />
            <div className="flex justify-between text-[13px] font-semibold">
              <span>Tổng cộng</span>
              <span>{formatPrice(currentOrder.total)}</span>
            </div>
          </div>
        </>
      )}
    </aside>
  );
}
