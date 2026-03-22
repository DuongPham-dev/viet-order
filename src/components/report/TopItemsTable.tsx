type TopItem = {
  rank: number;
  name: string;
  quantity: number;
  revenue: number;
  percent: number;
};

interface TopItemsTableProps {
  items: TopItem[];
}

export default function TopItemsTable(props: TopItemsTableProps) {
  // ...render logic here
  return <div>TopItemsTable</div>;
}
