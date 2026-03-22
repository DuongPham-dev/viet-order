interface OrderTimerProps {
  minutes: number;
  status: "pending" | "preparing" | "done";
}

export default function OrderTimer(props: OrderTimerProps) {
  // ...render logic here
  return <div>OrderTimer</div>;
}
