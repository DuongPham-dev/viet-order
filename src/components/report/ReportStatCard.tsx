import { ReactNode } from "react";

interface ReportStatCardProps {
  label: string;
  value: string; // đã format sẵn, VD: "4.820.000đ"
  trend?: number; // số %, VD: 12 → hiện "↑ +12%"
  icon: ReactNode;
}

export default function ReportStatCard(props: ReportStatCardProps) {
  // ...render logic here
  return <div>ReportStatCard</div>;
}
