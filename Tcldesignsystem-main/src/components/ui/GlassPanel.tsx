import { cn } from "@/lib/cn";
import { HTMLAttributes, forwardRef } from "react";

interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
  grain?: boolean;
}

export const GlassPanel = forwardRef<HTMLDivElement, GlassPanelProps>(
  ({ elevated, grain, className, children, ...props }, ref) => {
    const baseStyles =
      "rounded-[var(--radius-md)] border border-[var(--color-border)] backdrop-blur-[14px] transition-all duration-[var(--dur-mid)] [transition-timing-function:var(--ease-out)] [transition-property:background-color,border-color,opacity]";

    const backgroundStyle = elevated
      ? "bg-[var(--color-surface-elevated)]"
      : "bg-[var(--color-surface-glass)]";

    return (
      <div
        ref={ref}
        className={cn(
          baseStyles,
          backgroundStyle,
          grain && "bg-noise",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

GlassPanel.displayName = "GlassPanel";