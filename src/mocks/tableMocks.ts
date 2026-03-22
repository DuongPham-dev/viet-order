import { TableStatus } from "@/components/table/TableStatusBadge";

type TableMock = {
  tableId: string;
  tableNumber: number;
  status: TableStatus;
};

export const TABLE_MOCKS: TableMock[] = [
  { tableId: "1", tableNumber: 1, status: TableStatus.Occupied },
  { tableId: "2", tableNumber: 2, status: TableStatus.Empty },
  { tableId: "3", tableNumber: 3, status: TableStatus.Reserved },
  { tableId: "4", tableNumber: 4, status: TableStatus.Empty },
  { tableId: "5", tableNumber: 5, status: TableStatus.Occupied },
  { tableId: "6", tableNumber: 6, status: TableStatus.Reserved },
];
