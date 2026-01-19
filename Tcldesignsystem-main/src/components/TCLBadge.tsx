export function TCLBadge() {
  return (
    <div className="inline-flex items-center gap-3 text-[var(--color-text-tertiary)] group cursor-pointer">
      <div className="flex flex-col gap-[3px]">
        <div className="h-[2px] w-8 bg-[var(--color-text-tertiary)] transition-all duration-[var(--dur-mid)] [transition-timing-function:var(--ease-out)] group-hover:bg-[var(--color-text-primary)]" />
        <div className="h-[2px] w-5 bg-[var(--color-text-tertiary)] transition-all duration-[var(--dur-mid)] [transition-timing-function:var(--ease-out)] group-hover:bg-[var(--color-text-primary)]" />
        <div className="h-[2px] w-6 bg-[var(--color-text-tertiary)] transition-all duration-[var(--dur-mid)] [transition-timing-function:var(--ease-out)] group-hover:bg-[var(--color-text-primary)]" />
      </div>
      <div className="font-mono text-xs tracking-[0.12em] transition-colors duration-[var(--dur-mid)] [transition-timing-function:var(--ease-out)] group-hover:text-[var(--color-text-primary)]">
        TCL // SYS.v1
      </div>
    </div>
  );
}