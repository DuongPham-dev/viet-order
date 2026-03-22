import { ReactNode } from "react";

interface OrderColumnProps {
  title: string;
  pipColor: string;
  count: number;
  children: ReactNode;
}

export default function OrderColumn(props: OrderColumnProps) {
  // ...render logic here
  return <div>OrderColumn</div>;
}
