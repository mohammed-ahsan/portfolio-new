import Image from 'next/image'
import profilePic from '../assets/mypaint.png'
import BackgroundCircles from './BackgroundCircles'
import SwipeSlider from './SwipeSlider'

const links = [
  { href: '#about', label: 'About me' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Get in touch' },
]

export default function Hero() {
  return (
    <div className="relative isolate mx-auto flex min-h-[calc(100svh-4rem)] w-[min(100%-2rem,76rem)] items-center py-16 md:py-24">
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
          <BackgroundCircles />
          <SwipeSlider className="hero-portrait-slider relative z-10" label="Portrait and profile cards">
            <article className="portrait-card relative overflow-hidden rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-3">
              <Image
                className="aspect-square w-full rounded-[1.25rem] bg-[var(--surface-muted)] object-contain"
                alt="Portrait of Mohammad Ahsun Habib Sadi"
                height={1024}
                width={1024}
                src={profilePic}
                priority
                draggable={false}
                sizes="(max-width: 768px) 80vw, 360px"
              />
              <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/10 bg-black/60 p-4 text-white backdrop-blur-md">
                <p className="font-semibold">From interfaces to infrastructure</p>
                <p className="mt-1 text-sm text-white/80">A practical, product-minded engineer.</p>
              </div>
            </article>
            <article className="portrait-profile-card flex aspect-square flex-col justify-between rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow)] sm:p-6">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                  More than code
                </p>
                <span className="text-xs font-medium text-[var(--subtle)]" aria-hidden="true">02</span>
              </div>
              <div className="my-4">
                <h2 className="display-font text-2xl font-semibold leading-tight tracking-tight text-[var(--foreground)]">
                  Product-minded engineering.
                </h2>
                <p className="mt-3 text-sm leading-5 text-[var(--muted)]">
                  I work across web, mobile, backend, and practical AI to ship useful, dependable products.
                </p>
              </div>
              <div className="flex items-end justify-between gap-2 border-t border-[var(--border)] pt-4">
                <div>
                  <p className="text-xs text-[var(--subtle)]">Currently</p>
                  <p className="mt-1 text-sm font-medium text-[var(--foreground)]">
                    Senior Engineer · SaaS Framer
                  </p>
                </div>
                <a className="shrink-0 text-sm font-semibold text-[var(--accent)] hover:underline" href="#experience">
                  View work <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          </SwipeSlider>
        </div>
      </div>
    </div>
  )
}
