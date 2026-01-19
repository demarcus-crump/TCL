"use client";

import { Button } from "./Button";

interface ThemeToggleProps {
  theme: "dark" | "light";
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={onToggle}
      aria-label={`Switch to ${theme === "dark" ? "Paper" : "Noir"} mode`}
      className="font-mono text-xs"
    >
      {theme === "dark" ? "PAPER" : "NOIR"}
    </Button>
  );
}