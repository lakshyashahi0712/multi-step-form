// src/components/ProgressBar.tsx
import { Progress } from "./ui/progress";

interface Props {
  current: number;
  total: number;
  percentage: number;
}

export function ProgressBar({ current, total, percentage }: Props) {
  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm font-medium text-foreground">
          Step {current} of {total}
        </span>
        <span className="text-sm text-muted-foreground">{percentage}%</span>
      </div>
      <Progress value={percentage} className="h-2" />
    </div>
  );
}