// src/components/ChapterHeader.tsx
import { cn } from "../lib/utils";

interface Props {
  title: string;
  screenNumber: number;
  totalScreensInChapter: number;
}

export function ChapterHeader({ title, screenNumber, totalScreensInChapter }: Props) {
  return (
    <div className="mb-8 text-center">
      <h1 className="text-3xl font-bold text-foreground mb-4">{title}</h1>
      <div className="flex justify-center space-x-2">
        {Array.from({ length: totalScreensInChapter }, (_, i) => (
          <div
            key={i}
            className={cn(
              "w-3 h-3 rounded-full transition-colors duration-200",
              i <= screenNumber ? 'bg-primary' : 'bg-muted'
            )}
          />
        ))}
      </div>
    </div>
  );
}