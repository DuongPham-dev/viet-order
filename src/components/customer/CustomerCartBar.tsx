interface CustomerCartBarProps {
  count: number;
  total: number;
  onCheckout: () => void;
}

export default function CustomerCartBar(props: CustomerCartBarProps) {
  // ...render logic here
  return <div>CustomerCartBar</div>;
}
