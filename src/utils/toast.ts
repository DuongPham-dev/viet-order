import { toast } from "react-toastify";

// Toast đơn mới — dùng trong realtime listener
// Chỉ cần đúng những string/number cần hiển thị
export function showOrderToast(params: {
  orderId: string;
  tableNumber: number;
  itemCount: number;
  total: number;
}): void {
  // Implement UI toast here, e.g.:
  // toast.success(`Đơn #${params.orderId} cho bàn ${params.tableNumber} (${params.itemCount} món) tổng ${params.total}đ đã tạo!`)
}

// Toast thành công chung
// Chỉ cần message string
export function showSuccessToast(message: string): void {
  toast.success(message);
}

// Toast lỗi chung
export function showErrorToast(message: string): void {
  toast.error(message);
}

// Toast thông tin chung
export function showInfoToast(message: string): void {
  toast.info(message);
}
