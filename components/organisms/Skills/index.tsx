'use client'

import { useEffect, useState } from 'react'
import SectionHeading from '@/components/molecules/SectionHeading'
import Tag from '@/components/atoms/Tag'

const SKILL_GROUPS = [
  {
    category: 'Languages',
    tagline: 'Type-safe, low-level systems & high-performance scripting',
    badge: '[lang::sys]',
    skills: ['JavaScript', 'TypeScript', 'C', 'C++'],
    icon: (
      <svg className="w-4 h-4 text-[var(--accent)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    category: 'Frontend Engineering',
    tagline: 'Modern reactive component UI & GPU-accelerated animation engines',
    badge: '[ui::render]',
    skills: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'GSAP Animation'],
    icon: (
      <svg className="w-4 h-4 text-[#38BDF8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <line x1="8" x2="16" y1="21" y2="21" />
        <line x1="12" x2="12" y1="17" y2="21" />
      </svg>
    ),
  },
  {
    category: 'Backend & APIs',
    tagline: 'Scalable daemon services, auth pipelines & distributed micro-architecture',
    badge: '[srv::daemon]',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication', 'Refresh Tokens', 'Middleware'],
    icon: (
      <svg className="w-4 h-4 text-[#539E43]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect width="20" height="8" x="2" y="2" rx="2" />
        <rect width="20" height="8" x="2" y="14" rx="2" />
        <line x1="6" x2="6.01" y1="6" y2="6" />
        <line x1="6" x2="6.01" y1="18" y2="18" />
      </svg>
    ),
  },
  {
    category: 'Databases & Storage',
    tagline: 'Relational schema, NoSQL documents & cloud storage layers',
    badge: '[db::sql]',
    skills: ['MongoDB', 'PostgreSQL (Supabase)', 'Mongoose', 'Database Indexing'],
    icon: (
      <svg className="w-4 h-4 text-[#336791]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
      </svg>
    ),
  },
  {
    category: 'AI & Inference APIs',
    tagline: 'Deep learning inference pipelines & prompt engineering',
    badge: '[ai::hf-pipe]',
    skills: ['Hugging Face Inference API', 'RESTful API Design', 'AI Reasoning Prompts'],
    icon: (
      <svg className="w-4 h-4 text-[#F59E0B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2a8 8 0 0 0-8 8c0 3.37 2.08 6.25 5 7.42V20a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2.58c2.92-1.17 5-4.05 5-7.42a8 8 0 0 0-8-8z" />
        <line x1="12" x2="12" y1="2" y2="4" />
      </svg>
    ),
  },
  {
    category: 'Developer Tools & DevOps',
    tagline: 'Kali Linux environment, Git versioning, shell scripting & API suites',
    badge: '[kali::tools]',
    skills: ['Git', 'GitHub', 'Linux (Kali)', 'Bash / Shell', 'Postman', 'VS Code', 'npm / pnpm'],
    icon: (
      <svg className="w-4 h-4 text-[var(--text-bright)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="4 17 10 11 4 5" />
        <line x1="12" x2="20" y1="19" y2="19" />
      </svg>
    ),
  },
]

const SKILL_BENTO_LAYOUTS = [
  // Layout 0: Dual Featured Pillars (6+6, 4+4+4)
  [
    'col-span-12 md:col-span-6 lg:col-span-6',
    'col-span-12 md:col-span-6 lg:col-span-6',
    'col-span-12 md:col-span-6 lg:col-span-6',
    'col-span-12 md:col-span-6 lg:col-span-6',
    'col-span-12 md:col-span-6 lg:col-span-6',
    'col-span-12 md:col-span-6 lg:col-span-6',
  ],
  // Layout 1: Symmetrical Asymmetric Pairs (7+5, 5+7, 6+6)
  [
    'col-span-12 lg:col-span-7',
    'col-span-12 lg:col-span-5',
    'col-span-12 lg:col-span-5',
    'col-span-12 lg:col-span-7',
    'col-span-12 md:col-span-6 lg:col-span-6',
    'col-span-12 md:col-span-6 lg:col-span-6',
  ],
  // Layout 2: Dominant Wing Symmetrical (8+4, 4+8, 6+6)
  [
    'col-span-12 md:col-span-6 lg:col-span-4',
    'col-span-12 md:col-span-6 lg:col-span-8',
    'col-span-12 md:col-span-6 lg:col-span-8',
    'col-span-12 md:col-span-6 lg:col-span-4',
    'col-span-12 md:col-span-6 lg:col-span-6',
    'col-span-12 md:col-span-6 lg:col-span-6',
  ],
]

const Skills = () => {
  const [layoutIdx, setLayoutIdx] = useState(0)

  useEffect(() => {
    const randomIdx = Math.floor(Math.random() * SKILL_BENTO_LAYOUTS.length)
    setLayoutIdx(randomIdx)
  }, [])

  const currentLayout = SKILL_BENTO_LAYOUTS[layoutIdx]

  return (
    <section className="relative py-12" id="skills">
      <SectionHeading
        num="01"
        label="TECHNICAL STACK"
        title="Skills & Technologies"
        aside={
          <>
            ~/stack
            <br />
            <span style={{ color: 'var(--text-faint)' }}>core competencies · bento</span>
          </>
        }
      />

      <div className="grid grid-cols-12 gap-4 auto-rows-fr">
        {SKILL_GROUPS.map((group, idx) => {
          const spanCls = currentLayout[idx] || 'col-span-12 md:col-span-6 lg:col-span-4'
          const isWide = spanCls.includes('col-span-7') || spanCls.includes('col-span-8')

          return (
            <div
              key={group.category}
              className={`cursor-target p-5 md:p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] hover:shadow-[0_8px_30px_-8px_var(--accent-glow)] transition-all duration-200 flex flex-col justify-between ${spanCls}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="font-[family-name:var(--font-mono)] text-[14px] text-[var(--accent)] font-semibold flex items-center gap-2.5">
                    <span className="p-1 rounded bg-[var(--surface-2)] border border-[var(--border-strong)] flex items-center justify-center">
                      {group.icon}
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-[var(--surface-2)] text-[var(--accent)] border border-[var(--border-strong)]">
                      {group.badge}
                    </span>
                    <span className="text-[var(--text-bright)]">{group.category}</span>
                  </div>
                  {isWide && (
                    <span className="font-[family-name:var(--font-mono)] text-[10.5px] px-2 py-0.5 rounded-md bg-[var(--surface-2)] text-[var(--accent)] border border-[var(--accent-dim)]">
                      [primary]
                    </span>
                  )}
                </div>
                <p className="text-[12.5px] text-[var(--text-dim)] font-[family-name:var(--font-mono)] mb-4 leading-relaxed">
                  {`// ${group.tagline}`}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 mt-auto border-t border-dashed border-[var(--border)]">
                {group.skills.map((skill) => (
                  <Tag
                    key={skill}
                    label={skill}
                    highlighted={isWide && (skill.includes('React') || skill.includes('Node') || skill.includes('TypeScript') || skill.includes('Linux'))}
                  />
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Skills
