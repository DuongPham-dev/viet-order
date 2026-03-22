interface CustomerMenuItemProps {
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  tags: string[];
  isFeatured?: boolean;
  quantity: number;
  onAdd: () => void;
  onChangeQty: (delta: number) => void;
}

export default function CustomerMenuItem(props: CustomerMenuItemProps) {
  // ...render logic here
  return <div>CustomerMenuItem</div>;
}
