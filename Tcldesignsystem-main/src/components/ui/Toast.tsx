import { Toaster } from "sonner";

export function TCLToaster() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: "var(--color-surface-elevated)",
          color: "var(--color-text-primary)",
          border: "1px solid var(--color-border)",
          borderRadius: "var(--radius-md)",
          fontFamily: "var(--font-ui)",
        },
        className: "backdrop-blur-md",
      }}
    />
  );
}
