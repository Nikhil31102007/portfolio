interface SectionHeadingProps {
  num: string
  label: string
  title: string
  aside?: React.ReactNode
}

const SectionHeading = ({ num, label, title, aside }: SectionHeadingProps) => (
  <div className="flex items-baseline justify-between gap-4 mb-6 pb-3.5 border-b border-[var(--border)]">
    <div>
      <div className="font-[family-name:var(--font-mono)] text-[12px] tracking-[0.06em] uppercase flex items-center gap-1.5">
        <span className="text-[var(--accent)] font-semibold">[{num}]</span>
        <span className="text-[var(--text)] font-semibold">{label}</span>
      </div>
      <h2 className="font-[family-name:var(--font-mono)] font-semibold text-[clamp(24px,3vw,32px)] tracking-[-0.03em] text-[var(--text-bright)] mt-1.5 mb-0">
        {title}
      </h2>
    </div>
    {aside && (
      <div className="font-[family-name:var(--font-mono)] text-[12px] text-[var(--text-dim)] text-right hidden sm:block">
        {aside}
      </div>
    )}
  </div>
)

export default SectionHeading
