interface MenuItemCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  tags: string[];
  isActive: boolean;
  onEdit: () => void;
  onToggle: (active: boolean) => void;
}

export default function MenuItemCard(props: MenuItemCardProps) {
  // ...render logic here
  return <div>MenuItemCard</div>;
}
