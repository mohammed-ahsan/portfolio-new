export default function BackgroundCircles() {
  return (
    <div className="hero-orbits pointer-events-none absolute left-1/2 top-1/2 z-0 aspect-square w-[calc(100%+6rem)] -translate-x-1/2 -translate-y-1/2 md:w-[38rem]" aria-hidden="true">
      <div className="hero-orbit absolute inset-0 rounded-full border border-[var(--border)] opacity-70" />
      <div className="hero-orbit hero-orbit-slow absolute inset-[2%] rounded-full border border-[var(--border)] opacity-70 md:inset-12" />
      <div className="hero-orbit hero-orbit-reverse absolute inset-[4%] rounded-full border border-[var(--border)] opacity-70 md:inset-24" />
      <div className="hero-orbit hero-orbit-accent absolute inset-[6%] rounded-full border border-[var(--accent)] opacity-40 md:inset-36" />
      <div className="hero-orbit-glow absolute inset-[42%] rounded-full bg-[var(--accent)] opacity-10 blur-2xl" />
    </div>
  )
}
