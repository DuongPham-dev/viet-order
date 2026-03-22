import { TableStatus } from "@/components/table/TableStatusBadge";

export const TABLE_DETAIL_MOCK = {
  tableNumber: 7,
  status: TableStatus.Occupied,
  qrValue: "https://vietorder.vn/m/the-phin-house?table=07",
  totalOrdersToday: 3,
  revenueToday: 320000,
  currentOrder: {
    orderId: "#ORD-1247",
    createdAt: "14:32 · 22/03/2025",
    status: "Đang phục vụ",
    items: [{ name: "Cold Brew Tăng Lực", quantity: 2, price: 39000 }],
    total: 78000,
  },
};
