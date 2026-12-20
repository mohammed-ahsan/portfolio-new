import { AcademicCapIcon } from '@heroicons/react/24/outline'
import SwipeCard from './SwipeCard'

const details = [
  'Member, UIU Robotics Club (2019–2020)',
  'Workshop: Vehicle Tracking Management System',
  'Hardware: Arduino R3, NEO-6M GPS, SIM800L',
  'C libraries: TinyGPS, Adafruit FONA, libwebsockets',
]

export default function Education() {
  return (
    <section id="education" className="section-container" aria-labelledby="education-title">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">Learning & foundations</p>
      <h2 className="section-title" id="education-title">Education.</h2>
      <SwipeCard className="mr-4 max-w-3xl rounded-2xl">
        <article className="card-gradient flex flex-col gap-6 rounded-2xl p-6 sm:flex-row sm:p-8">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--surface-muted)] text-[var(--accent)]">
            <AcademicCapIcon className="h-7 w-7" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[var(--accent)]">2018 – 2022</p>
            <h3 className="display-font mt-2 text-2xl font-semibold text-[var(--foreground)]">
              BSc in Computer Science &amp; Engineering
            </h3>
            <p className="mt-2 text-lg text-[var(--muted)]">United International University</p>
            <ul className="mt-6 space-y-2 border-t border-[var(--border)] pt-5 text-sm leading-6 text-[var(--muted)]">
              {details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
          </div>
        </article>
      </SwipeCard>
    </section>
  )
}
