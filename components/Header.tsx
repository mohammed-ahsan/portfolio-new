import { ArrowDownTrayIcon } from '@heroicons/react/24/outline'
import ThemeToggle from './ThemeToggle'

const navigation = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--header)] backdrop-blur-xl">
      <div className="layout-container grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-3 py-3 md:flex md:h-16 md:justify-between md:py-0">
        <a
          href="#home"
          className="display-font text-xl font-bold tracking-tight text-[var(--foreground)]"
          aria-label="Sadi, home"
        >
          Sadi<span className="text-[var(--accent)]">.</span>
        </a>

        <nav aria-label="Main navigation" className="order-3 col-span-2 flex flex-wrap items-center gap-x-5 gap-y-2 md:order-none md:gap-7">
          {navigation.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="inline-flex min-h-6 items-center text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="order-2 flex items-center gap-2 md:order-none">
          <ThemeToggle />
          <a
            href="/Resume.pdf"
            download
            aria-label="Download resume"
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[var(--foreground)] px-4 text-sm font-semibold text-[var(--background)] transition-opacity hover:opacity-80"
          >
            <ArrowDownTrayIcon className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Resume</span>
          </a>
        </div>
      </div>
    </header>
  )
}
