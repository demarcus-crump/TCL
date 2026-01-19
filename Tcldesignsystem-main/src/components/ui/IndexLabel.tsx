import { cn } from "@/lib/cn";

interface IndexLabelProps {
  index: string;
  className?: string;
}

export function IndexLabel({ index, className }: IndexLabelProps) {
  return (
    <div
      className={cn(
        "font-mono text-xs tracking-[0.12em] uppercase",
        "text-[var(--color-text-tertiary)]",
        "transition-colors duration-[var(--dur-mid)] [transition-timing-function:var(--ease-out)]",
        className
      )}
    >
      {index}
    </div>
  );
}