import { cn } from "@/lib/cn";
import { IndexLabel } from "./IndexLabel";

interface SectionHeaderProps {
  index?: string;
  label?: string;
  title: string;
  outlineWord?: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeader({
  index,
  label,
  title,
  outlineWord,
  subtitle,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("space-y-4", className)}>
      {index && <IndexLabel index={index} />}
      
      {label && (
        <div className="text-xs tracking-[0.12em] uppercase text-[var(--color-text-secondary)] transition-colors duration-[var(--dur-mid)] [transition-timing-function:var(--ease-out)]">
          {label}
        </div>
      )}
      
      <h2 className="text-[clamp(2.5rem,5vw,4rem)] leading-[1.1] font-[700] tracking-[-0.02em]">
        {title}
        {outlineWord && (
          <>
            {" "}
            <span
              className="inline-block transition-all duration-[var(--dur-mid)] [transition-timing-function:var(--ease-out)]"
              style={{
                WebkitTextStroke: "1.5px var(--color-text-secondary)",
                WebkitTextFillColor: "transparent",
                color: "transparent",
              }}
            >
              {outlineWord}
            </span>
          </>
        )}
      </h2>
      
      {subtitle && (
        <p className="text-[clamp(1.125rem,2vw,1.25rem)] text-[var(--color-text-secondary)] max-w-[60ch] transition-colors duration-[var(--dur-mid)] [transition-timing-function:var(--ease-out)]">
          {subtitle}
        </p>
      )}
    </div>
  );
}