// --- Types ---
type OrderLineItem = {
  price: number;
  quantity: number;
};

type OrderSummary = {
  subtotal: number;
  serviceFee: number;
  total: number;
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const SERVICE_FEE_RATE = 0.05;

// Tính tạm tính từ danh sách items
export function calcSubtotal(items: OrderLineItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

// Tính phí phục vụ
export function calcServiceFee(subtotal: number): number {
  return Math.round(subtotal * SERVICE_FEE_RATE);
}

// Tính tổng cộng
export function calcTotal(subtotal: number): number {
  return subtotal + calcServiceFee(subtotal);
}

// Format summary object để hiển thị
export function getOrderSummary(items: OrderLineItem[]): OrderSummary {
  const subtotal = calcSubtotal(items);
  const serviceFee = calcServiceFee(subtotal);
  return { subtotal, serviceFee, total: subtotal + serviceFee };
}
