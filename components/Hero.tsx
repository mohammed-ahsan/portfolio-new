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
    <div className="layout-container relative isolate py-8 sm:py-12 lg:py-16">
      <div className="relative z-10 grid w-full min-w-0 items-center gap-8 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-12">
        <div className="min-w-0 max-w-3xl">
          <p className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--muted)] sm:px-4 sm:text-sm">
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
            <span>Software Engineer · Dhaka, Bangladesh</span>
          </p>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Web · Mobile · Agentic AI
          </p>
          <h1 className="display-font text-[clamp(2.5rem,5.5vw,4.5rem)] font-semibold leading-[1.06] tracking-[-0.055em] text-[var(--foreground)]">
            Building software
            <span className="block text-[var(--muted)]">that moves work forward.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8">
            I&apos;m Mohammad Sadi, a software engineer creating production web, mobile,
            backend, and AI-powered products—from first idea to reliable systems.
          </p>
          <nav aria-label="Explore portfolio" className="mt-6 flex flex-wrap gap-2 sm:gap-3">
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
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[var(--muted)]">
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

        <div className="relative mx-auto w-full min-w-0 max-w-xs sm:max-w-sm">
          <BackgroundCircles />
          <SwipeSlider className="hero-portrait-slider relative z-10" label="Portrait and profile cards">
            <article className="portrait-card relative overflow-hidden rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-3">
              <Image
                className="aspect-square h-full w-full rounded-[1.25rem] bg-[var(--surface-muted)] object-cover"
                alt="Portrait of Mohammad Ahsun Habib Sadi"
                height={1024}
                width={1024}
                src={profilePic}
                draggable={false}
                sizes="(max-width: 40rem) calc(100vw - 2rem), (max-width: 64rem) 32rem, 24rem"
              />
              <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/10 bg-black/60 p-3 text-white backdrop-blur-md sm:p-4">
                <p className="text-sm font-semibold">From interfaces to infrastructure</p>
                <p className="mt-1 text-xs text-white/80 sm:text-sm">A practical, product-minded engineer.</p>
              </div>
            </article>
            <article className="portrait-profile-card flex flex-col justify-between rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow)] sm:p-6">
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
              <div className="flex flex-wrap items-end justify-between gap-3 border-t border-[var(--border)] pt-4">
                <div className="min-w-0">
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
