// Tính số phút từ thời điểm tạo đến hiện tại
export function minutesSince(date: Date): number {
  const now = new Date();
  return Math.floor((now.getTime() - date.getTime()) / 60000);
}

// Kiểm tra có phải hôm nay không
export function isToday(date: Date): boolean {
  const now = new Date();
  return (
    now.getFullYear() === date.getFullYear() &&
    now.getMonth() === date.getMonth() &&
    now.getDate() === date.getDate()
  );
}

// Lấy range ngày (dùng cho filter báo cáo)
export function getDateRange(days: number): { from: Date; to: Date } {
  const to = new Date();
  const from = new Date();
  from.setDate(to.getDate() - days + 1);
  return { from, to };
}
