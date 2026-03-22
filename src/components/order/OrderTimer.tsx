import { Badge } from "@/components/common";
import { getTimerConfig, type TimerConfig, TimerVariant } from "@/utils/date";

import { OrderStatus } from "./OrderCard";

type OrderTimerProps = {
  minutes: number;
  status: OrderStatus;
};

const DONE_CONFIG: TimerConfig = {
  label: () => "Hoàn tất",
  variant: TimerVariant.Success,
};

export default function OrderTimer({ minutes, status }: OrderTimerProps) {
  const config =
    status === OrderStatus.Done ? DONE_CONFIG : getTimerConfig(minutes);

  return <Badge variant={config.variant}>{config.label(minutes)}</Badge>;
}
