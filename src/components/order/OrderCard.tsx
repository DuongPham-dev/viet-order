import { Button, Divider } from "@/components/common";
import OrderTimer from "./OrderTimer";
import { formatPrice } from "@/utils/format";

export enum OrderStatus {
  Pending = "pending",
  Preparing = "preparing",
  Done = "done",
}

type OrderCardItem = {
  name: string;
  quantity: number;
  price: number;
};

type OrderCardProps = {
  orderId: string;
  tableNumber: number;
  items: OrderCardItem[];
  total: number;
  createdAt: Date;
  status: OrderStatus;
  onConfirm?: () => void;
  onReady?: () => void;
};

const BASE_CLASS =
  "bg-white rounded-[var(--radius-lg)] border-[1.5px] p-4 flex flex-col gap-3 transition-all duration-150";
const PENDING_CLASS =
  "border-[var(--color-primary)] shadow-[0_0_0_3px_var(--color-primary-light)]";
const DEFAULT_CLASS = "border-[var(--color-border)]";

function minutesSince(date: Date) {
  return Math.max(0, Math.floor((Date.now() - date.getTime()) / 60000));
}

export default function OrderCard({
  orderId,
  tableNumber,
  items,
  total,
  createdAt,
  status,
  onConfirm,
  onReady,
}: OrderCardProps) {
  const cardClass =
    status === OrderStatus.Pending
      ? `${BASE_CLASS} ${PENDING_CLASS}`
      : `${BASE_CLASS} ${DEFAULT_CLASS}`;

  return (
    <div className={cardClass}>
      {/* Top row: orderId + timer */}
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-bold">{orderId}</span>
        <OrderTimer minutes={minutesSince(createdAt)} status={status} />
      </div>
      {/* Table number */}
      <div className="text-[12px] text-muted -mt-1">Bàn {tableNumber}</div>
      <Divider />
      {/* Items */}
      <div className="flex flex-col gap-1">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2 text-[12px]">
            <span className="text-[11px] font-bold text-primary bg-primary-light px-1.5 py-0.5 rounded">
              {item.quantity}x
            </span>
            <span className="text-body">{item.name}</span>
          </div>
        ))}
      </div>
      <Divider />
      {/* Total row */}
      <div className="flex justify-between text-[13px]">
        <span className="text-muted">Tổng cộng</span>
        <span className="font-semibold text-ink">{formatPrice(total)}</span>
      </div>
      <Divider />
      {/* Action button */}
      {status === OrderStatus.Pending && (
        <Button variant="primary" size="lg" fullWidth onClick={onConfirm}>
          Xác nhận đơn
        </Button>
      )}
      {status === OrderStatus.Preparing && (
        <Button variant="outline" size="lg" fullWidth onClick={onReady}>
          Sẵn sàng mang
        </Button>
      )}
      {/* No button when done */}
    </div>
  );
}
