import SectionHeading from '@/components/molecules/SectionHeading'
import { SITE_AUTHOR } from '@/lib/site'

const PROFILES = [
  {
    platform: 'LeetCode',
    handle: 'lllyodfronterra',
    href: SITE_AUTHOR.leetcode,
    meta: '150+ solved · DSA',
  },
  {
    platform: 'GitHub',
    handle: 'Nikhil31102007',
    href: SITE_AUTHOR.github,
    meta: 'repos · open-source · hackathons',
  },
  {
    platform: 'LinkedIn',
    handle: 'nikhil-mishra-8957s40',
    href: SITE_AUTHOR.linkedin,
    meta: 'network · professional profile',
  },
  {
    platform: 'Email',
    handle: SITE_AUTHOR.email,
    href: `mailto:${SITE_AUTHOR.email}`,
    meta: 'direct contact',
  },
]

const CodingProfiles = () => {
  return (
    <section className="relative py-16" id="profiles">
      <SectionHeading
        num="05"
        label="PROFILES"
        title="Coding Profiles & Links"
        aside={
          <>
            ~/profiles
            <br />
            <span style={{ color: 'var(--text-faint)' }}>public endpoints</span>
          </>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PROFILES.map((item) => (
          <a
            key={item.platform}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group block p-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] transition-[border-color] duration-150 no-underline"
          >
            <div className="flex items-baseline justify-between gap-2 mb-1">
              <span className="font-[family-name:var(--font-mono)] text-[14px] font-medium text-[var(--text-bright)] group-hover:text-[var(--accent)] transition-colors">
                {item.platform}
              </span>
              <span className="font-[family-name:var(--font-mono)] text-[12px] text-[var(--text-faint)] group-hover:text-[var(--accent)] transition-colors">
                ↗
              </span>
            </div>
            <div className="font-[family-name:var(--font-mono)] text-[12.5px] text-[var(--text-dim)] truncate">
              {item.handle}
            </div>
            <div className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-faint)] mt-2">
              {`// ${item.meta}`}
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

export default CodingProfiles
