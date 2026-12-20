import SwipeSlider from './SwipeSlider'
import CategoryCard from './CategoryCard'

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
            <CategoryCard key={group.title} number={`0${index + 1}`} {...group} />
          ))}
        </SwipeSlider>
      </div>
    </section>
  )
}
