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

interface ProjectCardProps {
  project: ProjectData
  className?: string
  featured?: boolean
  spanVariant?: string
}

const ProjectCard = ({ project, className = '', featured = false }: ProjectCardProps) => (
  <article
    className={`cursor-target relative flex flex-col justify-between border border-[var(--border)] rounded-2xl bg-[var(--surface)] p-5 md:p-6 transition-[border-color,transform,box-shadow] duration-200 hover:border-[var(--accent)] hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-10px_var(--accent-glow)] ${className}`}
  >
    {/* Top Bar */}
    <div>
      <div className="flex items-center justify-between gap-3 mb-1.5 font-[family-name:var(--font-mono)]">
        <div className="flex items-center gap-2">
          <span className="text-[11.5px] font-semibold text-[var(--accent)] tracking-[0.08em]">
            [0x0{project.num.replace(/^0+/, '')}]
          </span>
          {featured && (
            <span className="text-[10px] px-2 py-0.5 rounded bg-[var(--accent-dim)] text-[var(--accent)] border border-[var(--accent)] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
              [primary]
            </span>
          )}
        </div>
        <span className="text-[10.5px] text-[var(--text-dim)] px-2 py-0.5 rounded bg-[var(--surface-2)] border border-[var(--border-strong)]">
          [{project.role.toLowerCase().replace(/\s*·\s*/g, '::').replace(/\s+/g, '-')}]
        </span>
      </div>

      <h3 className="font-[family-name:var(--font-mono)] text-[18px] md:text-[20px] tracking-[-0.02em] text-[var(--text-bright)] mt-2 mb-0.5 font-semibold leading-snug">
        {project.title}
      </h3>

      {project.subtitle && (
        <div className="font-[family-name:var(--font-mono)] text-[12px] text-[var(--accent)] mb-2 font-medium opacity-90">
          {`// ${project.subtitle}`}
        </div>
      )}

      <p className="text-[13.5px] text-[var(--text)] leading-[1.6] mb-3 text-pretty font-[family-name:var(--font-mono)]">
        {project.desc}
      </p>

      {project.bullets && project.bullets.length > 0 && (
        <ul className="text-[12.5px] space-y-1.5 mb-4 font-[family-name:var(--font-mono)]">
          {project.bullets.map((b, i) => (
            <li key={i} className="leading-[1.5] flex items-start gap-2">
              <span className="text-[var(--accent)] font-bold select-none">›</span>
              <span className="text-[var(--text)]">{b}</span>
            </li>
          ))}
        </ul>
      )}

      {featured && (
        <div className="my-3 p-3 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] font-[family-name:var(--font-mono)] text-[11.5px] text-[var(--text-dim)]">
          <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-[var(--border)]">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
              <span className="text-[10.5px] text-[var(--text-faint)] ml-2">[arch::pipeline]</span>
            </div>
            <span className="text-[10px] text-[var(--accent)]">[status::production-ready]</span>
          </div>
          <div className="text-[11px] text-[var(--text)] leading-relaxed space-y-0.5">
            <div className="text-[var(--accent)]">$ ./deploy --pipeline {project.title.toLowerCase().replace(/\s+/g, '-')}</div>
            <div className="text-[var(--text-dim)]">&gt; REST API | JWT Session Guard | Low-latency response</div>
          </div>
        </div>
      )}
    </div>

    {/* Bottom Bar & Links */}
    <div className="mt-auto">
      <div className="flex flex-wrap gap-1.5 mb-3">
        {project.tags.map((t) => (
          <Tag key={t} label={t} highlighted={featured && (t.includes('React') || t.includes('Node') || t.includes('Express') || t.includes('TypeScript'))} />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-dashed border-[var(--border)] font-[family-name:var(--font-mono)]">
        {project.links.map((l) => (
          <Button
            key={l.label}
            as="a"
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            variant="ghost"
            className="relative z-[1] text-[11.5px]"
          >
            [ {l.label} ] ↗
          </Button>
        ))}
      </div>
    </div>
  </article>
)

export default ProjectCard
