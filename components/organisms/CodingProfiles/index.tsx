'use client'

import { useEffect, useState } from 'react'
import SectionHeading from '@/components/molecules/SectionHeading'
import { SITE_AUTHOR } from '@/lib/site'

const PROFILES = [
  {
    platform: 'LeetCode',
    badge: '[algo::dsa]',
    handle: 'lllyodfronterra',
    href: SITE_AUTHOR.leetcode,
    meta: '150+ verified solutions · Graph algorithms & DP',
    highlight: '[active solver]',
    icon: (
      <svg className="w-5 h-5 text-[#FFA116]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .666-1.607L9.4 8.447l4.083-4.367c.54-.54.54-1.414-.003-1.955A1.378 1.378 0 0 0 13.483 0zm-2.88 5.485a1.378 1.378 0 0 0-.968.403L3.89 11.666a4.417 4.417 0 0 0-.955 1.523 4.307 4.307 0 0 0 .044 2.083 4.316 4.316 0 0 0 1.05 1.636l4.277 4.193c1.375 1.325 3.58 1.304 4.93-.046l2.396-2.392a.688.688 0 0 0-.003-.974.69.69 0 0 0-.972-.003l-2.396 2.392a2.01 2.01 0 0 1-2.798-.027l-4.277-4.193a2.316 2.316 0 0 1-.564-.881 2.32 2.32 0 0 1-.024-1.12 2.378 2.378 0 0 1 .516-.819l5.745-5.778a.69.69 0 0 0 .003-.974.688.688 0 0 0-.486-.205z" />
      </svg>
    ),
  },
  {
    platform: 'GitHub',
    badge: '[git::repos]',
    handle: 'Nikhil31102007',
    href: SITE_AUTHOR.github,
    meta: 'Repositories · Open-Source architecture · Hackathons',
    highlight: '[public source]',
    icon: (
      <svg className="w-5 h-5 text-[var(--text-bright)]" viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    platform: 'LinkedIn',
    badge: '[net::social]',
    handle: 'nikhil-mishra-8957s40',
    href: SITE_AUTHOR.linkedin,
    meta: 'Professional engineering network & career updates',
    highlight: '[connect network]',
    icon: (
      <svg className="w-5 h-5 text-[#0A66C2]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.4 9.74v-8.37H5.06v8.37h2.8z" />
      </svg>
    ),
  },
  {
    platform: 'Direct Email',
    badge: '[smtp::mail]',
    handle: SITE_AUTHOR.email,
    href: `mailto:${SITE_AUTHOR.email}`,
    meta: 'Direct engineering collaboration & inquiry channel',
    highlight: '[instant dispatch]',
    icon: (
      <svg className="w-5 h-5 text-[var(--accent)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
]

const PROFILE_BENTO_LAYOUTS = [
  // Layout 0: Quad Equal Grid (6+6, 6+6)
  [
    'col-span-12 md:col-span-6',
    'col-span-12 md:col-span-6',
    'col-span-12 md:col-span-6',
    'col-span-12 md:col-span-6',
  ],
  // Layout 1: Symmetrical Asymmetric Pairs (7+5, 5+7)
  [
    'col-span-12 lg:col-span-7',
    'col-span-12 lg:col-span-5',
    'col-span-12 lg:col-span-5',
    'col-span-12 lg:col-span-7',
  ],
  // Layout 2: Symmetrical Dual Wings (8+4, 4+8)
  [
    'col-span-12 lg:col-span-8',
    'col-span-12 lg:col-span-4',
    'col-span-12 lg:col-span-4',
    'col-span-12 lg:col-span-8',
  ],
]

const CodingProfiles = () => {
  const [layoutIdx, setLayoutIdx] = useState(0)

  useEffect(() => {
    const randomIdx = Math.floor(Math.random() * PROFILE_BENTO_LAYOUTS.length)
    setLayoutIdx(randomIdx)
  }, [])

  const currentLayout = PROFILE_BENTO_LAYOUTS[layoutIdx]

  return (
    <section className="relative py-12" id="profiles">
      <SectionHeading
        num="05"
        label="NETWORK & PROFILES"
        title="Coding Profiles & Links"
        aside={
          <>
            ~/profiles
            <br />
            <span style={{ color: 'var(--text-faint)' }}>public endpoints · bento</span>
          </>
        }
      />

      <div className="grid grid-cols-12 gap-4 auto-rows-fr">
        {PROFILES.map((item, idx) => {
          const spanCls = currentLayout[idx] || 'col-span-12 md:col-span-6'

          return (
            <a
              key={item.platform}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`cursor-target group p-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] hover:shadow-[0_8px_30px_-8px_var(--accent-glow)] transition-all duration-200 no-underline flex flex-col justify-between ${spanCls}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[var(--surface-2)] border border-[var(--border-strong)] flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <span className="font-[family-name:var(--font-mono)] text-[15px] font-semibold text-[var(--text-bright)] group-hover:text-[var(--accent)] transition-colors">
                        {item.platform}
                      </span>
                      <span className="ml-2 font-[family-name:var(--font-mono)] text-[10px] px-1.5 py-0.5 rounded bg-[var(--surface-2)] text-[var(--accent)] border border-[var(--border)]">
                        {item.badge}
                      </span>
                    </div>
                  </div>
                  <span className="font-[family-name:var(--font-mono)] text-[12px] text-[var(--text-dim)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                    [↗]
                  </span>
                </div>

                <div className="font-[family-name:var(--font-mono)] text-[13px] text-[var(--accent)] font-medium truncate mb-1.5 pl-1">
                  $ {item.handle}
                </div>
                <div className="font-[family-name:var(--font-mono)] text-[12px] text-[var(--text-dim)] leading-[1.5] pl-1">
                  {`// ${item.meta}`}
                </div>
              </div>

              <div className="pt-3 mt-4 border-t border-dashed border-[var(--border)] flex items-center justify-between">
                <span className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-dim)] group-hover:text-[var(--text-bright)] transition-colors">
                  {item.highlight}
                </span>
                <span className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--accent)] font-semibold">
                  open endpoint →
                </span>
              </div>
            </a>
          )
        })}
      </div>
    </section>
  )
}

export default CodingProfiles
