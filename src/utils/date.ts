export enum TimerVariant {
  Success = "success",
  Warning = "warning",
  Danger = "danger",
}

export type TimerConfig = {
  label: (minutes: number) => string;
  variant: TimerVariant;
};

export type DateRange = {
  from: Date;
  to: Date;
};

export function getTimerConfig(minutes: number): TimerConfig {
  if (minutes < 3)
    return { label: () => "Vừa vào", variant: TimerVariant.Success };
  if (minutes < 10)
    return { label: (m) => `${m} phút`, variant: TimerVariant.Warning };
  return { label: (m) => `${m} phút ⚠️`, variant: TimerVariant.Danger };
}

// Calculate minutes elapsed since a given date
export function minutesSince(date: Date): number {
  const now = new Date();
  return Math.floor((now.getTime() - date.getTime()) / 60000);
}

// Check if a given date is today
export function isToday(date: Date): boolean {
  const now = new Date();
  return (
    now.getFullYear() === date.getFullYear() &&
    now.getMonth() === date.getMonth() &&
    now.getDate() === date.getDate()
  );
}

// Get a date range starting N days ago up to today
export function getDateRange(days: number): DateRange {
  const to = new Date();
  const from = new Date();
  from.setDate(to.getDate() - days + 1);
  return { from, to };
}
