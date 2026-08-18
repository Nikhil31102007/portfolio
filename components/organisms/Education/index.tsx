import SectionHeading from '@/components/molecules/SectionHeading'

const Education = () => {
  return (
    <section className="relative py-12" id="education">
      <SectionHeading
        num="03"
        label="ACADEMICS & DEGREE"
        title="Education"
        aside={
          <>
            ~/education
            <br />
            <span style={{ color: 'var(--text-faint)' }}>degree &amp; institution</span>
          </>
        }
      />

      <div className="cursor-target border border-[var(--border)] rounded-2xl bg-[var(--surface)] p-5 md:p-6 transition-all duration-200 hover:border-[var(--accent)] hover:shadow-[0_8px_30px_-8px_var(--accent-glow)]">
        <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[11.5px] text-[var(--accent)] mb-2.5">
          <span className="text-[var(--text-faint)]">&gt; </span>
          <span>cat /etc/education.conf</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="font-[family-name:var(--font-mono)] text-[10.5px] text-[var(--accent)] tracking-[0.08em] uppercase mb-1">
              [degree::bachelor-of-technology]
            </div>
            <h3 className="font-[family-name:var(--font-mono)] text-[18px] md:text-[20px] font-semibold text-[var(--text-bright)]">
              Computer Science &amp; Engineering
            </h3>
            <p className="text-[13.5px] font-[family-name:var(--font-mono)] text-[var(--text-dim)] mt-1">
              Indian Institute of Information Technology Una
            </p>
          </div>

          <div className="flex md:flex-col items-start md:items-end justify-between gap-1.5 border-t md:border-t-0 pt-2.5 md:pt-0 border-dashed border-[var(--border)]">
            <span className="font-[family-name:var(--font-mono)] text-[12px] text-[var(--text-bright)] bg-[var(--surface-2)] px-2.5 py-0.5 rounded-md border border-[var(--border-strong)]">
              [2025 – 2029]
            </span>
            <span className="font-[family-name:var(--font-mono)] text-[11.5px] text-[var(--accent)] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
              [status::in-progress]
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
