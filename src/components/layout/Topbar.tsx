import { ReactNode } from "react";

interface TopbarProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}

export default function Topbar(props: TopbarProps) {
  // ...render logic here
  return <div>Topbar</div>;
}
