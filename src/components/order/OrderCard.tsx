import { ReactNode } from "react";

interface OrderCardProps {
  orderId: string;
  tableNumber: number;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  createdAt: Date;
  status: "pending" | "preparing" | "done";
  onConfirm?: () => void;
  onReady?: () => void;
}

export default function OrderCard(props: OrderCardProps) {
  // ...render logic here
  return <div>OrderCard</div>;
}
