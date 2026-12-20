import { EnvelopeIcon, MapPinIcon, PhoneIcon } from '@heroicons/react/24/outline'

const contactMethods = [
  { label: 'Email', value: 'earth.ahsan@gmail.com', href: 'mailto:earth.ahsan@gmail.com', Icon: EnvelopeIcon },
  { label: 'Phone', value: '+880 1521 421675', href: 'tel:+8801521421675', Icon: PhoneIcon },
  { label: 'Location', value: 'Dhaka, Bangladesh', Icon: MapPinIcon },
]

export default function Contact() {
  return (
    <section id="contact" className="section-container" aria-labelledby="contact-title">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">Have something in mind?</p>
      <h2 className="section-title" id="contact-title">Let&apos;s make it happen.</h2>
      <div className="grid min-w-0 items-start gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:gap-12">
        <div className="min-w-0">
          <p className="max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8">
            I&apos;m open to discussing product ideas, engineering opportunities, and thoughtful collaborations.
            Reach out and tell me what you&apos;re working on.
          </p>
          <a
            href="mailto:earth.ahsan@gmail.com"
            className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--accent)] px-6 font-semibold text-[var(--background)] transition-transform hover:-translate-y-0.5"
          >
            Start a conversation <span aria-hidden="true">↗</span>
          </a>
        </div>
        <ul className="grid gap-3">
          {contactMethods.map(({ label, value, href, Icon }) => {
            const content = (
              <>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-muted)] text-[var(--accent)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--subtle)]">{label}</span>
                  <span className="mt-1 block break-words text-sm font-medium text-[var(--foreground)]">{value}</span>
                </span>
              </>
            )

            return (
              <li key={label}>
                {href ? (
                  <a href={href} className="card-gradient flex items-center gap-4 rounded-xl p-4 hover:-translate-y-0.5">
                    {content}
                  </a>
                ) : (
                  <div className="card-gradient flex items-center gap-4 rounded-xl p-4">
                    {content}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
