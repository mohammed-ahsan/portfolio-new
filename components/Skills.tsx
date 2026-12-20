import SwipeSlider from './SwipeSlider'

type SkillGroup = {
  title: string
  description: string
  skills: string[]
}

const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend & mobile',
    description: 'Accessible, responsive product interfaces across devices.',
    skills: ['React', 'Next.js', 'React Native', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
  },
  {
    title: 'Backend & APIs',
    description: 'Services and integrations that connect the product end to end.',
    skills: ['NestJS', 'Node.js', 'Express.js', 'FastAPI', 'Golang', 'REST APIs'],
  },
  {
    title: 'AI & automation',
    description: 'Tool-using agents, retrieval, and practical AI capabilities.',
    skills: ['Agentic workflows', 'MCP', 'RAG', 'Google Vertex AI', 'SDXL', 'Python/Gradio'],
  },
  {
    title: 'Data & infrastructure',
    description: 'Reliable data, asynchronous work, and real-time communication.',
    skills: ['PostgreSQL', 'MySQL', 'Supabase', 'Redis', 'RabbitMQ', 'Socket.IO', 'Prisma', 'Cloudinary'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section-container" aria-labelledby="skills-title">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">Tools I work with</p>
      <h2 className="section-title" id="skills-title">The right tool for the problem.</h2>
      <div className="max-w-4xl">
        <SwipeSlider label="Skill categories">
          {skillGroups.map((group, index) => (
            <article key={group.title} className="card-gradient rounded-2xl p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <span className="display-font text-sm font-semibold text-[var(--accent)]">0{index + 1}</span>
                <div>
                  <h3 className="display-font text-xl font-semibold text-[var(--foreground)]">{group.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{group.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${group.title} technologies`}>
                    {group.skills.map((skill) => (
                      <li key={skill} className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1.5 text-sm text-[var(--muted)]">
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
    </section>
  )
}
