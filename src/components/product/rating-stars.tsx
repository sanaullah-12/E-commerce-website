import { Star } from "lucide-react";
import { cn } from "@/utils/cn";

interface RatingStarsProps {
  rating: number;
  className?: string;
}

export const RatingStars = ({ rating, className }: RatingStarsProps) => {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      {Array.from({ length: 5 }).map((_, index) => {
        const filled = index + 1 <= Math.round(rating);
        return (
          <Star
            key={index}
            className={cn(
              "h-3.5 w-3.5",
              filled ? "fill-amber-400 text-amber-400" : "text-slate-300 dark:text-slate-600"
            )}
          />
        );
      })}
      <span className="ml-1 text-xs text-[var(--color-text-muted)]">{rating.toFixed(1)}</span>
    </div>
  );
};
