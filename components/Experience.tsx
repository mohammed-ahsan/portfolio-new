import Image from 'next/image'
import { ArrowTopRightOnSquareIcon, ChevronDownIcon } from '@heroicons/react/24/outline'
import SwipeSlider from './SwipeSlider'

type Project = {
  name: string
  description: string
  skills: string[]
  highlights: string[]
  logo?: string
  appLink?: string
}

type ExperienceItem = {
  company: string
  companyLogo?: string
  companyLink?: string
  role: string
  period: string
  location: string
  projects: Project[]
}

const experiences: ExperienceItem[] = [
  {
    company: 'SaaS Framer',
    companyLogo: '/images/saasframer_logo.jpg',
    companyLink: 'https://saasframer.com',
    role: 'Senior Software Engineer',
    period: 'Feb 2025 – Present',
    location: 'Remote',
    projects: [
      {
        name: 'BoundBot',
        description: 'Agentic AI sales, support, and commerce platform',
        logo: '/images/boundbot_logo.webp',
        appLink: 'https://www.boundbot.com/',
        skills: ['React', 'React Native', 'NestJS', 'FastAPI', 'Golang', 'Vertex AI', 'MCP', 'RAG'],
        highlights: [
          'Built multi-step agent workflows with deterministic rules, API tools, wait states, and execution history.',
          'Integrated MCP servers over SSE and Streamable HTTP, including hosted access with team API keys.',
          'Delivered retrieval across FAQs, documents, crawled sites, and product catalogs.',
          'Shipped human takeover, validation, Playground testing, and configurable model modes.',
          'Contributed to shared inbox, leads, orders, inventory, POS, and Android companion workflows.',
        ],
      },
    ],
  },
  {
    company: 'MyManager',
    companyLogo: '/images/mymanager.com_logo.png',
    companyLink: 'https://mymanager.com',
    role: 'Full-Stack Engineer',
    period: 'Dec 2023 – Dec 2025',
    location: 'Onsite',
    projects: [
      {
        name: 'MyManager CRM',
        description: 'Enterprise CRM and AI-powered business automation platform',
        logo: '/images/mymanager.com_logo.png',
        appLink: 'https://mymanager.com',
        skills: ['React', 'React Native', 'NestJS', 'FastAPI', 'Redis', 'RabbitMQ', 'Socket.IO', 'GrapesJS'],
        highlights: [
          'Led feature delivery across web, iOS, Android, APIs, and AI chatbot capabilities.',
          'Built event-driven workflows with Redis Pub/Sub and RabbitMQ.',
          'Delivered real-time chat with Redis caching, offline mobile storage, and unread tracking.',
          'Integrated GrapesJS publishing, FastAPI websites, and reliable notification queues.',
        ],
      },
    ],
  },
  {
    company: 'SaaS Framer',
    companyLogo: '/images/saasframer_logo.jpg',
    companyLink: 'https://saasframer.com',
    role: 'Software Engineer',
    period: 'Aug 2021 – Nov 2023',
    location: 'Remote',
    projects: [
      {
        name: 'HeyFood',
        description: 'Multi-vendor food delivery platform',
        logo: '/images/logo-circle-green.svg',
        appLink: 'https://www.heyfood.africa',
        skills: ['React Native', 'React', 'Express.js', 'Prisma', 'MySQL', 'Socket.IO', 'Google Maps'],
        highlights: [
          'Built customer, restaurant, rider, and dashboard experiences.',
          'Implemented geofencing, live tracking, scheduling, payment webhooks, and JWT authentication.',
        ],
      },
      {
        name: 'SnapWiz',
        description: 'AI image generation SaaS',
        logo: '/images/snapwiz_logo.webp',
        skills: ['Next.js', 'Supabase', 'PostgreSQL', 'Zustand', 'Zod', 'Cloudinary', 'SDXL', 'ComfyUI'],
        highlights: [
          'Built the Next.js application with Supabase/PostgreSQL, Zustand, Zod, and Cloudinary.',
          'Hosted SDXL on cloud GPUs and enabled personalized LoRA training through Python/Gradio APIs.',
        ],
      },
      {
        name: 'ImmigrationQuestion',
        description: 'Client-lawyer platform for a US immigration law firm',
        logo: '/images/immigrationquestion_lawyers_forum_logo.webp',
        appLink: 'https://immigrationquestions.com',
        skills: ['Next.js', 'React Native', 'Express.js', 'REST APIs', 'JWT', 'Notifications'],
        highlights: [
          'Worked as the sole developer across web, iOS, Android, and backend services.',
          'Implemented role-based access, legal Q&A, service requests, real-time communication, and releases.',
        ],
      },
      {
        name: 'My Sheep Manager',
        description: 'Offline-first livestock management for iOS and Android',
        skills: ['React Native', 'Offline Storage', 'Synchronization', 'Authentication'],
        highlights: [
          'Built animal, health, breeding, and farm analytics workflows with offline storage and sync.',
          'Implemented multi-user access and optimized for low-power devices.',
        ],
      },
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section-container" aria-labelledby="experience-title">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">Where I&apos;ve worked</p>
      <h2 className="section-title" id="experience-title">Experience & selected work.</h2>

      <div className="space-y-5">
        {experiences.map((experience, index) => (
          <details
            key={`${experience.company}-${experience.role}`}
            className="group card-gradient overflow-hidden rounded-2xl"
            open={index === 0}
          >
            <summary className="flex cursor-pointer list-none items-center gap-3 p-4 text-left marker:hidden sm:gap-5 sm:p-6">
              {experience.companyLogo ? (
                <Image
                  src={experience.companyLogo}
                  alt=""
                  width={64}
                  height={64}
                  className="h-10 w-10 shrink-0 rounded-xl bg-white object-contain p-1.5 sm:h-14 sm:w-14 sm:p-2"
                />
              ) : (
                <span className="display-font flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-muted)] text-lg font-bold text-[var(--accent)] sm:h-14 sm:w-14">
                  {experience.company.slice(0, 2)}
                </span>
              )}
              <span className="min-w-0 flex-1">
                <span className="display-font block text-xl font-semibold text-[var(--foreground)] sm:text-2xl">{experience.company}</span>
                <span className="mt-1 block font-medium text-[var(--accent)]">{experience.role}</span>
                <span className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-[var(--muted)]">
                  <span>{experience.period}</span>
                  <span><span className="mr-2" aria-hidden="true">·</span>{experience.location}</span>
                </span>
              </span>
              <ChevronDownIcon className="h-5 w-5 shrink-0 text-[var(--muted)] transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>

            {experience.companyLink && (
              <a
                href={experience.companyLink}
                target="_blank"
                rel="noreferrer"
                className="ml-4 inline-block pb-4 text-xs text-[var(--accent)] hover:underline sm:ml-6"
              >
                Visit company <span aria-hidden="true">↗</span>
              </a>
            )}

            <div className="border-t border-[var(--border)] p-3 sm:p-6">
              <SwipeSlider label={`${experience.company} projects`}>
                {experience.projects.map((project) => (
                  <article key={project.name} className="card-gradient flex flex-col gap-4 rounded-xl bg-[var(--surface-muted)] p-4 sm:p-5 lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-x-8">
                    <div className="flex items-start gap-3 lg:col-start-1 lg:row-start-1">
                      {project.logo && (
                        <Image
                          src={project.logo}
                          alt=""
                          width={48}
                          height={48}
                          className="h-10 w-10 shrink-0 rounded-lg bg-white object-contain p-1.5 sm:h-12 sm:w-12"
                        />
                      )}
                      <div className="min-w-0">
                        <h3 className="display-font text-lg font-semibold text-[var(--foreground)]">
                          {project.appLink ? (
                            <a href={project.appLink} target="_blank" rel="noreferrer" className="inline-flex max-w-full items-center gap-2 hover:text-[var(--accent)]">
                              <span className="min-w-0">{project.name}</span>
                              <ArrowTopRightOnSquareIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                            </a>
                          ) : project.name}
                        </h3>
                        <p className="mt-1 text-sm text-[var(--muted)]">{project.description}</p>
                      </div>
                    </div>
                    <ul className="space-y-2 text-sm leading-6 text-[var(--muted)] lg:col-start-2 lg:row-span-2 lg:row-start-1">
                      {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                    <ul className="mt-auto flex flex-wrap gap-2 lg:col-start-1 lg:row-start-2 lg:self-end" aria-label={`${project.name} technologies`}>
                      {project.skills.map((skill) => (
                        <li key={skill} className="rounded-full border border-[var(--border)] px-2.5 py-1 text-xs text-[var(--muted)]">
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </SwipeSlider>
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
