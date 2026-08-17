import Tag from '@/components/atoms/Tag'
import Button from '@/components/atoms/Button'

export interface ProjectData {
  num: string
  title: string
  subtitle: string
  role: string
  desc: string
  bullets?: string[]
  tags: string[]
  links: { label: string; href: string }[]
}

const ProjectCard = ({ project }: { project: ProjectData }) => (
  <article className="relative flex flex-col border border-[var(--border)] rounded-xl bg-[var(--surface)] p-6 transition-[border-color,transform] duration-200 hover:border-[var(--accent)] hover:-translate-y-0.5">
    <div className="flex items-center justify-between gap-2">
      <div className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--accent)] tracking-[0.08em]">
        [{project.num}]
      </div>
      <div className="font-[family-name:var(--font-mono)] text-[11.5px] text-[var(--text-dim)]">
        {project.role}
      </div>
    </div>

    <h3 className="font-[family-name:var(--font-mono)] text-[20px] tracking-[-0.02em] text-[var(--text-bright)] mt-3 mb-1 font-semibold">
      {project.title}
    </h3>

    {project.subtitle && (
      <div className="font-[family-name:var(--font-mono)] text-[12px] text-[var(--accent)] mb-3 opacity-90">
        {project.subtitle}
      </div>
    )}

    <p className="text-[14px] text-[var(--text)] leading-[1.6] mb-3 text-pretty">
      {project.desc}
    </p>

    {project.bullets && project.bullets.length > 0 && (
      <ul className="text-[13px] text-[var(--text-dim)] space-y-1 mb-4 list-disc list-inside">
        {project.bullets.map((b, i) => (
          <li key={i} className="leading-[1.5]">
            <span className="text-[var(--text)]">{b}</span>
          </li>
        ))}
      </ul>
    )}

    <div className="flex flex-wrap gap-1.5 mt-auto mb-4">
      {project.tags.map((t) => (
        <Tag key={t} label={t} />
      ))}
    </div>

    <div className="flex flex-wrap gap-2.5 pt-3.5 border-t border-dashed border-[var(--border)]">
      {project.links.map((l) => (
        <Button
          key={l.label}
          as="a"
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          variant="plain"
          className="relative z-[1] text-[12px]"
        >
          ↗ {l.label}
        </Button>
      ))}
    </div>
  </article>
)

export default ProjectCard
