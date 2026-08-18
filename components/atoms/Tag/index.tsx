interface TagProps {
  label: string
  highlighted?: boolean
}

const base = 'font-[family-name:var(--font-mono)] text-[11.5px] px-2.5 py-1 border rounded-[5px] transition-all duration-150 inline-flex items-center gap-1'
const normal = 'border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
const lit = 'border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-dim)] shadow-[0_0_12px_-3px_var(--accent-glow)] font-semibold'

const Tag = ({ label, highlighted = false }: TagProps) => (
  <span className={`cursor-target ${base} ${highlighted ? lit : normal}`}>{label}</span>
)

export default Tag
