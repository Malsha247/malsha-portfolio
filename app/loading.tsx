export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] text-[var(--fg-muted)]">
      <div className="flex items-center gap-2.5 font-mono text-xs">
        <span className="inline-block size-2 animate-pulse rounded-full bg-[var(--accent)]" />
        <span>Loading portfolio...</span>
      </div>
    </div>
  );
}
