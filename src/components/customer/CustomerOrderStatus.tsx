interface CustomerOrderStatusProps {
  orderId: string;
  status: "pending" | "preparing" | "done";
  estimatedMinutes?: number;
  items: { name: string; quantity: number; price: number; note?: string }[];
  createdAt: Date;
}

export default function CustomerOrderStatus(props: CustomerOrderStatusProps) {
  // ...render logic here
  return <div>CustomerOrderStatus</div>;
}
