interface SidebarProps {
  currentPath: string;
  storeName: string;
  userFullName: string;
  userRole: string;
  userAvatarUrl?: string;
}

export default function Sidebar(props: SidebarProps) {
  // ...render logic here
  return <div>Sidebar</div>;
}
