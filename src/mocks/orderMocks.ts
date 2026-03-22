import { OrderStatus } from "@/components/order/OrderCard";

export const ORDER_MOCKS = [
  {
    orderId: "#ORD-2847",
    tableNumber: 7,
    status: OrderStatus.Pending,
    createdAt: new Date(Date.now() - 2 * 60 * 1000),
    items: [
      { name: "Cold Brew Tăng Lực", quantity: 2, price: 39000 },
      { name: "Matcha Espresso Fusion", quantity: 1, price: 49000 },
    ],
    total: 127000,
  },
  {
    orderId: "#ORD-2844",
    tableNumber: 5,
    status: OrderStatus.Preparing,
    createdAt: new Date(Date.now() - 7 * 60 * 1000),
    items: [
      { name: "Cà phê sữa đá", quantity: 2, price: 35000 },
      { name: "Sinh tố bơ", quantity: 1, price: 45000 },
      { name: "Bánh flan", quantity: 1, price: 30000 },
    ],
    total: 145000,
  },
  {
    orderId: "#ORD-2842",
    tableNumber: 2,
    status: OrderStatus.Done,
    createdAt: new Date(Date.now() - 20 * 60 * 1000),
    items: [
      { name: "Espresso đá", quantity: 1, price: 35000 },
      { name: "Tiramisu", quantity: 1, price: 60000 },
    ],
    total: 95000,
  },
];
