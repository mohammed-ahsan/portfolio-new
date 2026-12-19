export default function BackgroundCircles() {
  return (
    <div className="pointer-events-none absolute -right-36 top-1/2 -z-10 hidden h-[38rem] w-[38rem] -translate-y-1/2 md:block" aria-hidden="true">
      <div className="absolute inset-0 rounded-full border border-[var(--border)] opacity-70" />
      <div className="absolute inset-12 rounded-full border border-[var(--border)] opacity-70" />
      <div className="absolute inset-24 rounded-full border border-[var(--border)] opacity-70" />
      <div className="absolute inset-36 rounded-full border border-[var(--accent)] opacity-40" />
      <div className="absolute inset-[42%] rounded-full bg-[var(--accent)] opacity-10 blur-2xl" />
    </div>
  )
}
