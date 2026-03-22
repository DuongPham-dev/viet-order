interface MenuCategoryTabsProps {
  categories: string[];
  active: string;
  onChange: (cat: string) => void;
}

export default function MenuCategoryTabs(props: MenuCategoryTabsProps) {
  // ...render logic here
  return <div>MenuCategoryTabs</div>;
}
