import { cn } from "@/utils/cn";

interface SkeletonProps {
  className?: string;
}

export const Skeleton = ({ className }: SkeletonProps) => {
  return (
    <div
      className={cn(
        "animate-pulse rounded-xl bg-gradient-to-r from-[var(--color-muted)] via-[var(--color-card-hover)] to-[var(--color-muted)] bg-[length:200%_100%]",
        className
      )}
    />
  );
};
