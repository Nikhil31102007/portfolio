import SectionHeading from '@/components/molecules/SectionHeading'

const Education = () => {
  return (
    <section className="relative py-16" id="education">
      <SectionHeading
        num="03"
        label="ACADEMICS"
        title="Education"
        aside={
          <>
            ~/education
            <br />
            <span style={{ color: 'var(--text-faint)' }}>degree &amp; institution</span>
          </>
        }
      />

      <div className="border border-[var(--border)] rounded-xl bg-[var(--surface)] p-6 transition-colors hover:border-[var(--border-strong)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--accent)] tracking-[0.08em] uppercase mb-1">
              Bachelor of Technology
            </div>
            <h3 className="font-[family-name:var(--font-mono)] text-[20px] font-semibold text-[var(--text-bright)]">
              Computer Science &amp; Engineering
            </h3>
            <p className="text-[14px] text-[var(--text)] mt-1">
              Indian Institute of Information Technology Una
            </p>
          </div>

          <div className="flex md:flex-col items-start md:items-end justify-between gap-2 border-t md:border-t-0 pt-3 md:pt-0 border-dashed border-[var(--border)]">
            <span className="font-[family-name:var(--font-mono)] text-[13px] text-[var(--text-bright)] bg-[var(--surface-2)] px-3 py-1 rounded-md border border-[var(--border-strong)]">
              2025 – 2029
            </span>
            <span className="font-[family-name:var(--font-mono)] text-[12px] text-[var(--accent)] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
              Pursuing
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
