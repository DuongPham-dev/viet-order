// Tạo URL cho QR code của bàn
// VD: https://vietorder.vn/m/{tenantSlug}?table=07
// Chỉ cần slug string và số bàn — không nhận Tenant hay Table object
export function buildTableQRValue(
  tenantSlug: string,
  tableNumber: number,
): string {
  // VD: https://vietorder.vn/m/{tenantSlug}?table=07
  return `https://vietorder.vn/m/${tenantSlug}?table=${String(tableNumber).padStart(2, "0")}`;
}

// Parse thông tin từ QR URL
export function parseQRValue(
  url: string,
): { tenantSlug: string; tableNumber: number } | null {
  // Parse from the expected format
  const match = url.match(/\/m\/([\w-]+)\?table=(\d+)/);
  if (!match) return null;
  return { tenantSlug: match[1], tableNumber: Number(match[2]) };
}
