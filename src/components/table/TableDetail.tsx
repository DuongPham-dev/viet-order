interface TableDetailProps {
  tableNumber: number;
  status: "occupied" | "empty" | "reserved";
  qrValue: string;
  totalOrdersToday: number;
  revenueToday: number;
  onDownload: () => void;
  onPrint: () => void;
  onReset: () => void;
}

export default function TableDetail(props: TableDetailProps) {
  // ...render logic here
  return <div>TableDetail</div>;
}
