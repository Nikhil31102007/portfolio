'use client'

import { useEffect, useState } from 'react'
import SectionHeading from '@/components/molecules/SectionHeading'

const HIGHLIGHTS = [
  {
    prefix: '$ dsa --verify-stats',
    badge: '[dsa::150+ solved]',
    title: 'Data Structures & Algorithms',
    desc: 'Demonstrated strong problem-solving proficiency across graph algorithms, dynamic programming, and data structures with 150+ verified solutions on LeetCode.',
    metric: '150+',
    metricLabel: 'LeetCode Solved',
  },
  {
    prefix: '$ systemctl status fullstack-app',
    badge: '[arch::production-ready]',
    title: 'Full-Stack Web Engineering',
    desc: 'Engineered production-grade REST APIs and responsive frontends using React, Node.js, Express.js, TypeScript, PostgreSQL, and MongoDB with secure JWT auth and refresh token flows.',
    metric: 'REST & JWT',
    metricLabel: 'Auth & APIs',
  },
  {
    prefix: '$ curl -X POST /api/v1/inference',
    badge: '[ai::hf-inference]',
    title: 'AI & Inference API Integration',
    desc: 'Integrated Hugging Face Inference API pipelines directly into live applications to deliver dynamic automated reasoning, suggestions, and real-time inference.',
    metric: 'Hugging Face',
    metricLabel: 'Model Integration',
  },
  {
    prefix: '$ id -nG nikhil | grep iiit-dev',
    badge: '[core::dev-team]',
    title: 'Institutional Systems & Dev Team',
    desc: 'Core member of the official Development Team at Indian Institute of Information Technology Una, building institutional digital systems, portals, and student developer initiatives.',
    metric: 'Dev Team',
    metricLabel: 'IIIT Una',
  },
  {
    prefix: '$ git log --oneline --hackathons',
    badge: '[hackathon::3x]',
    title: 'Hackathons & Team Collaboration',
    desc: 'Collaborated across agile engineering teams in hackathons (AMD Hackathon, NIT Delhi Hackathon, HackTheThrone) to deliver high-performance production architectures.',
    metric: '3+',
    metricLabel: 'Hackathons',
  },
]

const HIGHLIGHT_BENTO_LAYOUTS = [
  // Layout 0: Dual Top Features (6+6) + Triple Bottom (4+4+4)
  [
    'col-span-12 md:col-span-6 lg:col-span-6',
    'col-span-12 md:col-span-6 lg:col-span-6',
    'col-span-12 md:col-span-4 lg:col-span-4',
    'col-span-12 md:col-span-4 lg:col-span-4',
    'col-span-12 md:col-span-4 lg:col-span-4',
  ],
  // Layout 1: Top Hero Banner (12) + Symmetrical Quad (6+6, 6+6)
  [
    'col-span-12 lg:col-span-12',
    'col-span-12 md:col-span-6 lg:col-span-6',
    'col-span-12 md:col-span-6 lg:col-span-6',
    'col-span-12 md:col-span-6 lg:col-span-6',
    'col-span-12 md:col-span-6 lg:col-span-6',
  ],
  // Layout 2: Balanced Asymmetric Wings (7+5, 5+7)
  [
    'col-span-12 lg:col-span-7',
    'col-span-12 lg:col-span-5',
    'col-span-12 lg:col-span-5',
    'col-span-12 lg:col-span-7',
    'col-span-12 lg:col-span-12',
  ],
]

const Highlights = () => {
  const [layoutIdx, setLayoutIdx] = useState(0)

  useEffect(() => {
    const randomIdx = Math.floor(Math.random() * HIGHLIGHT_BENTO_LAYOUTS.length)
    setLayoutIdx(randomIdx)
  }, [])

  const currentLayout = HIGHLIGHT_BENTO_LAYOUTS[layoutIdx]

  return (
    <section className="relative py-12" id="highlights">
      <SectionHeading
        num="04"
        label="SYS_LOGS & HIGHLIGHTS"
        title="Key Highlights"
        aside={
          <>
            ~/highlights
            <br />
            <span style={{ color: 'var(--text-faint)' }}>{HIGHLIGHTS.length} records found · bento</span>
          </>
        }
      />

      <div className="grid grid-cols-12 gap-4 auto-rows-fr">
        {HIGHLIGHTS.map((item, idx) => {
          const spanCls = currentLayout[idx] || 'col-span-12 md:col-span-6 lg:col-span-6'

          return (
            <div
              key={idx}
              className={`cursor-target p-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] hover:shadow-[0_8px_30px_-8px_var(--accent-glow)] transition-all duration-200 flex flex-col justify-between ${spanCls}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="font-[family-name:var(--font-mono)] text-[11.5px] text-[var(--accent)] font-semibold flex items-center gap-1.5">
                    <span className="text-[var(--text-faint)]">&gt; </span>
                    {item.prefix}
                  </div>
                  <span className="font-[family-name:var(--font-mono)] text-[10.5px] px-2 py-0.5 rounded bg-[var(--surface-2)] text-[var(--accent)] border border-[var(--border-strong)]">
                    {item.badge}
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-mono)] text-[16px] md:text-[17px] font-semibold text-[var(--text-bright)] mb-2">
                  {item.title}
                </h3>
                <p className="text-[13px] text-[var(--text)] leading-[1.6]">
                  {item.desc}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-3 mt-4 border-t border-dashed border-[var(--border)] font-[family-name:var(--font-mono)]">
                <div className="text-[17px] font-bold text-[var(--accent)]">{item.metric}</div>
                <div className="text-[11.5px] text-[var(--text-dim)] font-medium">{item.metricLabel}</div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Highlights
