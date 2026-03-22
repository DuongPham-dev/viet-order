interface TableCardProps {
  tableId: string;
  tableNumber: number;
  status: "occupied" | "empty" | "reserved";
  selected?: boolean;
  onSelect: () => void;
}

export default function TableCard(props: TableCardProps) {
  // ...render logic here
  return <div>TableCard</div>;
}
