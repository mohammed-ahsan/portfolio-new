import SwipeSlider from './SwipeSlider'

const focusAreas = [
  {
    number: '01',
    title: 'Product engineering',
    description: 'Web and mobile experiences backed by APIs that are built to last.',
    skills: ['React', 'Next.js', 'React Native', 'Node.js'],
  },
  {
    number: '02',
    title: 'Agentic AI',
    description: 'Useful AI features grounded in tools, retrieval, and human control.',
    skills: ['Agent workflows', 'MCP', 'RAG', 'Vertex AI'],
  },
  {
    number: '03',
    title: 'Reliable systems',
    description: 'Real-time, asynchronous, and cloud-connected services for daily use.',
    skills: ['NestJS', 'FastAPI', 'Golang', 'RabbitMQ'],
  },
]

export default function About() {
  return (
    <section id="about" className="section-container" aria-labelledby="about-title">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">A little about me</p>
      <h2 className="section-title" id="about-title">Thoughtful software, built end to end.</h2>

      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="space-y-5 text-lg leading-8 text-[var(--muted)]">
          <p>
            I&apos;m a software engineer working across web, iOS, Android, and backend
            applications. I enjoy taking complex product needs and turning them into
            clear, dependable experiences.
          </p>
          <p>
            At SaaS Framer, I work on BoundBot—an AI sales, support, and commerce
            platform—alongside a small distributed engineering team. My experience
            spans business automation, real-time communication, commerce, and AI-powered SaaS.
          </p>
          <a className="inline-flex items-center gap-2 font-semibold text-[var(--accent)] hover:gap-3 transition-all" href="#experience">
            Explore my experience <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="min-w-0">
          <SwipeSlider label="Areas of expertise">
            {focusAreas.map((area) => (
              <article key={area.number} className="card-gradient rounded-2xl p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="display-font pt-1 text-sm font-semibold text-[var(--accent)]">{area.number}</span>
                  <div>
                    <h3 className="display-font text-xl font-semibold text-[var(--foreground)]">{area.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{area.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${area.title} technologies`}>
                      {area.skills.map((skill) => (
                        <li key={skill} className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1 text-xs text-[var(--muted)]">
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </SwipeSlider>
        </div>
      </div>
    </section>
  )
}
