import { AcademicCapIcon, CpuChipIcon } from '@heroicons/react/24/outline'
import SwipeSlider from './SwipeSlider'

const hardware = ['Arduino R3', 'NEO-6M GPS', 'SIM800L']
const libraries = ['TinyGPS', 'Adafruit FONA', 'libwebsockets']

export default function Education() {
  return (
    <section id="education" className="section-container section-container--compact" aria-labelledby="education-title">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
        Learning & foundations
      </p>
      <h2 className="section-title" id="education-title">Education.</h2>
      <SwipeSlider
        className="education-slider"
        label="Education and robotics activities"
      >
        <article className="card-gradient flex flex-col gap-4 rounded-2xl p-5 sm:p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-muted)] text-[var(--accent)] sm:h-14 sm:w-14">
              <AcademicCapIcon className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold uppercase tracking-wider text-[var(--accent)]">
                2018 – 2022
              </p>
              <h3 className="display-font mt-2 text-xl font-semibold leading-snug text-[var(--foreground)] sm:text-2xl">
                BSc in Computer Science &amp; Engineering
              </h3>
              <p className="mt-2 text-base leading-6 text-[var(--muted)] sm:text-lg">
                United International University
              </p>
            </div>
          </div>
          <p className="mt-auto border-t border-[var(--border)] pt-4 text-sm leading-6 text-[var(--muted)]">
            Built a strong foundation in software engineering and computer science.
          </p>
        </article>
        <article className="card-gradient flex flex-col gap-4 rounded-2xl p-5 sm:p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-muted)] text-[var(--accent)] sm:h-14 sm:w-14">
              <CpuChipIcon className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold uppercase tracking-wider text-[var(--accent)]">
                Extracurricular · 2019–2020
              </p>
              <h3 className="display-font mt-2 text-xl font-semibold leading-snug text-[var(--foreground)] sm:text-2xl">
                UIU Robotics Club
              </h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                Member · Vehicle Tracking Management System workshop
              </p>
            </div>
          </div>
          <div className="mt-auto grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-4">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--subtle)]">
                Hardware
              </h4>
              <ul className="mt-2 flex flex-wrap gap-2">
                {hardware.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1 text-xs text-[var(--muted)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--subtle)]">
                C libraries
              </h4>
              <ul className="mt-2 flex flex-wrap gap-2">
                {libraries.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1 text-xs text-[var(--muted)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </SwipeSlider>
    </section>
  )
}
