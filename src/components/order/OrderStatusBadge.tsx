interface OrderStatusBadgeProps {
  status: "pending" | "preparing" | "done";
}

export default function OrderStatusBadge(props: OrderStatusBadgeProps) {
  // ...render logic here
  return <div>OrderStatusBadge</div>;
}
