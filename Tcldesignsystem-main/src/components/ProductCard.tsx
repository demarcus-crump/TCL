import { Card } from "./ui/Card";
import { Button } from "./ui/Button";
import { cn } from "@/lib/cn";

interface ProductCardProps {
  index: string;
  name: string;
  description: string;
  accent: string;
  status?: "live" | "beta" | "coming-soon";
  href?: string;
}

export function ProductCard({
  index,
  name,
  description,
  accent,
  status = "coming-soon",
  href,
}: ProductCardProps) {
  const statusConfig = {
    live: { label: "LIVE", color: "var(--color-success)" },
    beta: { label: "BETA", color: "var(--color-warning)" },
    "coming-soon": { label: "COMING SOON", color: "var(--color-text-tertiary)" },
  };

  const config = statusConfig[status];

  return (
    <Card
      className={cn(
        "group h-full flex flex-col",
        href && "cursor-pointer hover:scale-[1.02]"
      )}
    >
      {/* Index + Status */}
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-xs text-[var(--color-text-tertiary)] transition-colors duration-[var(--dur-mid)] [transition-timing-function:var(--ease-out)]">
          {index}
        </span>
        <span
          className="font-mono text-xs px-2 py-1 rounded-md transition-all duration-[var(--dur-mid)] [transition-timing-function:var(--ease-out)]"
          style={{
            color: config.color,
            borderColor: config.color,
            border: "1px solid",
          }}
        >
          {config.label}
        </span>
      </div>

      {/* Product Name */}
      <h3
        className="text-2xl mb-3 tracking-tight transition-colors duration-[var(--dur-mid)] [transition-timing-function:var(--ease-out)]"
        style={{ color: status === "live" ? accent : "var(--color-text-primary)" }}
      >
        {name}
      </h3>

      {/* Description */}
      <p className="text-[var(--color-text-secondary)] mb-6 flex-1 transition-colors duration-[var(--dur-mid)] [transition-timing-function:var(--ease-out)]">
        {description}
      </p>

      {/* CTA */}
      {href && status === "live" && (
        <Button
          variant="ghost"
          size="sm"
          className="w-full"
          style={{
            borderColor: accent,
            color: accent,
          }}
          onClick={() => window.open(href, "_blank")}
        >
          Launch →
        </Button>
      )}

      {status === "beta" && (
        <Button variant="ghost" size="sm" className="w-full" disabled>
          Request Access
        </Button>
      )}
    </Card>
  );
}