// Format tiền VNĐ → "39.000đ"
// Nhận number/Date primitive — không nhận object
export function formatPrice(amount: number): string {
  return amount.toLocaleString("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  });
}

// Format tiền VNĐ rút gọn → "1.2tr" / "320k"
export function formatPriceShort(amount: number): string {
  if (amount >= 1_000_000)
    return (amount / 1_000_000).toFixed(1).replace(/\.0$/, "") + "tr";
  if (amount >= 1_000)
    return (amount / 1_000).toFixed(1).replace(/\.0$/, "") + "k";
  return amount.toString();
}

// Format số lượng → "2x"
export function formatQty(qty: number): string {
  return qty.toLocaleString("vi-VN");
}

// Format ngày → "Thứ 7, 22 tháng 3, 2025"
export function formatDate(date: Date): string {
  return date.toLocaleDateString("vi-VN");
}

// Format giờ → "14:32"
export function formatTime(date: Date): string {
  return date.toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Format datetime → "Hôm nay, 14:32"
export function formatDateTime(date: Date): string {
  return formatDate(date) + " " + formatTime(date);
}
