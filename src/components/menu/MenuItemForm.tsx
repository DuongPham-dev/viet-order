interface MenuItemFormProps {
  defaultValues?: {
    name: string;
    category: string;
    price: number;
    description: string;
    tags: string[];
    isActive: boolean;
  };
  categories: string[];
  onSave: (data: {
    name: string;
    category: string;
    price: number;
    description: string;
    tags: string[];
    isActive: boolean;
  }) => void;
  onClose: () => void;
}

export default function MenuItemForm(props: MenuItemFormProps) {
  // ...render logic here
  return <div>MenuItemForm</div>;
}
