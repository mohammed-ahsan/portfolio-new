import Image from 'next/image'
import profilePic from '../assets/mypaint.png'
import BackgroundCircles from './BackgroundCircles'

const links = [
  { href: '#about', label: 'About me' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Get in touch' },
]

export default function Hero() {
  return (
    <div className="relative isolate mx-auto flex min-h-[calc(100svh-4rem)] w-[min(100%-2rem,76rem)] items-center overflow-x-clip py-16 md:py-24">
      <BackgroundCircles />
      <div className="relative z-10 grid w-full items-center gap-12 md:grid-cols-[1.25fr_0.75fr] md:gap-16">
        <div className="max-w-3xl">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--muted)]">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            Software engineer · Dhaka, Bangladesh
          </p>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Web · Mobile · Agentic AI
          </p>
          <h1 className="display-font text-5xl font-semibold leading-[1.03] tracking-[-0.06em] text-[var(--foreground)] sm:text-6xl lg:text-7xl">
            Building software
            <span className="block text-[var(--muted)]">that moves work forward.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            I&apos;m Mohammad Sadi, a software engineer creating production web, mobile,
            backend, and AI-powered products—from first idea to reliable systems.
          </p>
          <nav aria-label="Explore portfolio" className="mt-9 flex flex-wrap gap-3">
            {links.map(({ href, label }, index) => (
              <a
                key={href}
                href={href}
                className={index === links.length - 1
                  ? 'inline-flex min-h-11 items-center rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--background)] transition-transform hover:-translate-y-0.5'
                  : 'heroButton'}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[var(--muted)]">
            <a className="transition-colors hover:text-[var(--foreground)]" href="https://github.com/mohammed-ahsan" target="_blank" rel="noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a className="transition-colors hover:text-[var(--foreground)]" href="https://www.linkedin.com/in/mohammed-a-883756b3/" target="_blank" rel="noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a className="transition-colors hover:text-[var(--foreground)]" href="mailto:earth.ahsan@gmail.com">
              Email <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-5 rounded-[2rem] border border-[var(--border)] rotate-3" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-3 shadow-2xl">
            <Image
              className="aspect-[4/5] w-full rounded-[1.25rem] object-cover"
              alt="Portrait of Mohammad Ahsun Habib Sadi"
              height={640}
              width={512}
              src={profilePic}
              priority
              sizes="(max-width: 768px) 80vw, 360px"
            />
            <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/10 bg-black/55 p-4 text-white backdrop-blur-md">
              <p className="font-semibold">From interfaces to infrastructure</p>
              <p className="mt-1 text-sm text-white/75">A practical, product-minded engineer.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
