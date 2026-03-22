export enum PaymentMethod {
  Counter = "counter",
  Transfer = "transfer",
}
interface CustomerOrderConfirmProps {
  tableNumber: number;
  items: { name: string; quantity: number; price: number }[];
  onSubmit: (data: {
    note: string;
    paymentMethod: "counter" | "transfer";
  }) => void;
}

export default function CustomerOrderConfirm(props: CustomerOrderConfirmProps) {
  // ...render logic here
  return <div>CustomerOrderConfirm</div>;
}
