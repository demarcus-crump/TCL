import { cn } from "@/lib/cn";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  isSuccess?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      isLoading,
      isSuccess,
      disabled,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] border font-medium transition-all duration-[var(--dur-mid)] [transition-timing-function:var(--ease-out)] cursor-pointer disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] [transition-property:transform,background-color,border-color,color,opacity]";

    const variants = {
      primary:
        "bg-[var(--color-text-primary)] border-[var(--color-text-primary)] text-[var(--color-bg)] hover:bg-[var(--color-text-secondary)] hover:border-[var(--color-text-secondary)]",
      secondary:
        "bg-[var(--color-surface-elevated)] border-[var(--color-border-strong)] text-[var(--color-text-primary)] hover:bg-[var(--color-surface-glass)]",
      ghost:
        "bg-transparent border-[var(--color-border)] text-[var(--color-text-primary)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface)]",
      danger:
        "bg-[var(--color-danger)] border-[var(--color-danger)] text-white hover:opacity-95",
    };

    const sizes = {
      sm: "h-9 px-3 text-sm",
      md: "h-11 px-4 text-base",
      lg: "h-12 px-6 text-base",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading && (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {isSuccess && <span>✓</span>}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";