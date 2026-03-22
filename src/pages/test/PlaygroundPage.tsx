import { useState } from "react";
import TableCard from "@/components/table/TableCard";
import TableDetail from "@/components/table/TableDetail";
import { TABLE_MOCKS } from "@/mocks/tableMocks";
import { TABLE_DETAIL_MOCK } from "@/mocks/tableDetailMocks";
import OrderCard from "@/components/order/OrderCard";
import OrderColumn from "@/components/order/OrderColumn";
import { ORDER_MOCKS } from "@/mocks/orderMocks";
import { ORDER_COLUMN_MOCKS } from "@/mocks/orderColumnMocks";

// Section wrapper
function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-b pb-8 mb-8">
      <h2 className="text-[16px] font-semibold mb-4">{title}</h2>
      {children}
    </section>
  );
}

export default function PlaygroundPage() {
  const [selectedId, setSelectedId] = useState<string | null>(
    TABLE_MOCKS[0]?.tableId ?? null,
  );

  return (
    <div className="min-h-screen bg-bg p-8">
      <div className="max-w-5xl mx-auto">
        {/* Page header */}
        <div className="mb-8">
          <h1 className="text-page-title font-bold inline-block">
            Component Playground
          </h1>
          <span className="ml-2 bg-yellow-100 text-yellow-800 text-[11px] px-2 py-0.5 rounded align-middle">
            Not for production
          </span>
          <div className="text-[12px] text-muted">Development only</div>
        </div>

        {/* TableCard section */}
        <Section title="── TableCard ──">
          <div className="grid grid-cols-4 gap-4">
            {TABLE_MOCKS.map((table) => (
              <TableCard
                key={table.tableId}
                tableId={table.tableId}
                tableNumber={table.tableNumber}
                status={table.status}
                selected={selectedId === table.tableId}
                onSelect={setSelectedId}
              />
            ))}
          </div>
          <div className="mt-3 text-[13px] text-muted">
            Selected:{" "}
            {selectedId
              ? `Bàn ${TABLE_MOCKS.find((t) => t.tableId === selectedId)?.tableNumber}`
              : "none"}
          </div>
        </Section>

        {/* TableDetail section */}
        <Section title="TableDetail">
          <div className="flex  border border-border rounded-(--radius-lg) overflow-hidden w-[320px]">
            <TableDetail
              {...TABLE_DETAIL_MOCK}
              onDownload={() => console.log("download")}
              onPrintBill={() => console.log("print bill")}
              onReset={() => console.log("reset")}
              onClose={() => console.log("close")}
            />
          </div>
        </Section>

        {/* OrderCard section */}
        <Section title="OrderCard">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl">
            {ORDER_MOCKS.map((order) => (
              <OrderCard
                key={order.orderId}
                {...order}
                onConfirm={() => console.log("confirm", order.orderId)}
                onReady={() => console.log("ready", order.orderId)}
              />
            ))}
          </div>
        </Section>

        {/* OrderColumn section */}
        <Section title="OrderColumn">
          <div className="flex gap-4 overflow-x-auto">
            {ORDER_COLUMN_MOCKS.map((col) => (
              <OrderColumn
                key={col.title}
                title={col.title}
                count={col.count}
                pipColor={col.pipColor}
              >
                {ORDER_MOCKS.filter((o) =>
                  col.title === "Đơn mới"
                    ? o.status === "pending"
                    : col.title === "Đang pha chế"
                      ? o.status === "preparing"
                      : o.status === "done",
                ).map((order) => (
                  <OrderCard
                    key={order.orderId}
                    {...order}
                    onConfirm={() => console.log("confirm", order.orderId)}
                    onReady={() => console.log("ready", order.orderId)}
                  />
                ))}
              </OrderColumn>
            ))}
          </div>
        </Section>

        {/* Add more sections for other components here */}
      </div>
    </div>
  );
}
