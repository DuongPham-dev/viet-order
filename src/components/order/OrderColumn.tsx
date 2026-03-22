import { type ReactNode } from "react";

type OrderColumnProps = {
  title: string;
  count: number;
  pipColor: string; // Tailwind class string, e.g. 'bg-[var(--color-primary)]'
  children: ReactNode;
};

const HEADER_CLASS =
  "flex items-center justify-between pb-3 border-b border-[var(--color-border)]";
const TITLE_CLASS =
  "flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-[var(--color-body)]";
const COUNT_CLASS =
  "text-[11px] font-bold px-2 py-0.5 rounded-md bg-[var(--color-bg)] text-[var(--color-muted)] border border-[var(--color-border)]";
const CARDS_CLASS = "flex flex-col gap-3 overflow-y-auto pt-3";

export default function OrderColumn({
  title,
  count,
  pipColor,
  children,
}: OrderColumnProps) {
  return (
    <div className="flex flex-col min-w-[280px] flex-1">
      <div className={HEADER_CLASS}>
        <div className={TITLE_CLASS}>
          <span className={`w-2 h-2 rounded-full ${pipColor}`} />
          {title}
        </div>
        <span className={COUNT_CLASS}>{count}</span>
      </div>
      <div className={CARDS_CLASS}>{children}</div>
    </div>
  );
}
