import { cn } from "@/lib/cn";
import { HTMLAttributes, ReactNode, forwardRef } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  meta?: string;
  rightSlot?: ReactNode;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ title, meta, rightSlot, className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-all duration-[var(--dur-mid)] [transition-timing-function:var(--ease-out)] [transition-property:background-color,border-color,transform]",
          "hover:border-[var(--color-border-strong)]",
          className
        )}
        {...props}
      >
        {(title || meta || rightSlot) && (
          <div className="flex items-start justify-between mb-4 pb-4 border-b border-[var(--color-border)] transition-[border-color] duration-[var(--dur-mid)] [transition-timing-function:var(--ease-out)]">
            <div>
              {title && (
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] transition-colors duration-[var(--dur-mid)] [transition-timing-function:var(--ease-out)]">
                  {title}
                </h3>
              )}
              {meta && (
                <p className="text-sm text-[var(--color-text-tertiary)] font-mono mt-1 transition-colors duration-[var(--dur-mid)] [transition-timing-function:var(--ease-out)]">
                  {meta}
                </p>
              )}
            </div>
            {rightSlot && <div>{rightSlot}</div>}
          </div>
        )}
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";