type Props = {
  number: string
  title: string
  description: string
  skills: string[]
}

export default function CategoryCard({ number, title, description, skills }: Props) {
  return (
    <article className="card-gradient flex flex-col rounded-2xl p-5 sm:p-6">
      <div className="flex items-baseline gap-3">
        <span className="display-font shrink-0 text-sm font-semibold text-[var(--accent)]">{number}</span>
        <h3 className="display-font min-w-0 text-xl font-semibold text-[var(--foreground)]">{title}</h3>
      </div>
      <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{description}</p>
      <ul className="mt-auto flex flex-wrap gap-2 pt-4" aria-label={`${title} technologies`}>
        {skills.map((skill) => (
          <li key={skill} className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1 text-xs leading-5 text-[var(--muted)]">
            {skill}
          </li>
        ))}
      </ul>
    </article>
  )
}
