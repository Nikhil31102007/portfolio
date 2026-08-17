import Image from 'next/image'
import { SITE_AUTHOR } from '@/lib/site'

const Hero = () => (
  <section className="pt-24 pb-16 relative" id="top">
    <div className="flex flex-col-reverse md:flex-row items-start md:items-center justify-between gap-8 max-w-[960px]">
      <div className="flex-1 max-w-[660px]">
        <div className="font-[family-name:var(--font-mono)] text-[13px] text-[var(--text-dim)] tracking-[0.04em] mb-4">
          <span className="text-[var(--text-faint)]">$ </span>whoami
        </div>

        <h1 className="font-[family-name:var(--font-mono)] text-[clamp(32px,5vw,52px)] font-bold tracking-[-0.035em] text-[var(--text-bright)] leading-[1.1] mb-3">
          Nikhil <span className="text-[var(--accent)]">Mishra</span>
        </h1>

        <p className="font-[family-name:var(--font-mono)] text-[clamp(15px,2vw,19px)] text-[var(--accent)] tracking-[-0.01em] mb-4 font-medium">
          Full-Stack Developer | AI &amp; Backend Enthusiast
        </p>

        <p className="text-[14.5px] font-[family-name:var(--font-mono)] text-[var(--text-dim)] mb-6">
          B.Tech in Computer Science &amp; Engineering ·{' '}
          <span className="text-[var(--text-bright)]">
            Indian Institute of Information Technology Una (2025–2029)
          </span>
        </p>

        <p className="text-[15px] text-[var(--text)] leading-[1.7] mb-8">
          Motivated Full-Stack Developer with experience building responsive, scalable web
          applications using React, Node.js, Express.js, and Tailwind CSS. Skilled in designing REST
          APIs, implementing secure JWT authentication, and integrating AI capabilities through the
          Hugging Face Inference API. Passionate about backend engineering, clean architecture, and
          solving real-world problems through modern web technologies.
        </p>

        <div className="flex flex-wrap gap-3 items-center">
          <a
            href="#projects"
            className="relative font-[family-name:var(--font-mono)] whitespace-nowrap shrink-0 transition-[border-color,background,transform,color] duration-[180ms] active:translate-y-px cursor-pointer inline-flex items-center gap-2 py-3 px-5 text-[13px] tracking-[-0.005em] rounded-lg border border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)] font-semibold hover:bg-transparent hover:border-[var(--accent)] hover:text-[var(--accent)] hover:shadow-[0_0_24px_-4px_var(--accent-glow)]"
          >
            → view projects
          </a>
          <a
            href="#contact"
            className="relative font-[family-name:var(--font-mono)] whitespace-nowrap shrink-0 transition-[border-color,background,transform,color] duration-[180ms] active:translate-y-px cursor-pointer inline-flex items-center gap-2 py-3 px-5 text-[13px] tracking-[-0.005em] rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-bright)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            $ get in touch
          </a>
        </div>

        <div className="mt-8 flex flex-wrap gap-4 font-[family-name:var(--font-mono)] text-[13px]">
          <a
            href={SITE_AUTHOR.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-dim)] hover:text-[var(--accent)] transition-colors duration-150"
          >
            github ↗
          </a>
          <a
            href={SITE_AUTHOR.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-dim)] hover:text-[var(--accent)] transition-colors duration-150"
          >
            linkedin ↗
          </a>
          <a
            href={SITE_AUTHOR.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-dim)] hover:text-[var(--accent)] transition-colors duration-150"
          >
            leetcode ↗
          </a>
          <a
            href={`mailto:${SITE_AUTHOR.email}`}
            className="text-[var(--text-dim)] hover:text-[var(--accent)] transition-colors duration-150"
          >
            email ↗
          </a>
        </div>
      </div>

      <div className="relative shrink-0 group">
        <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden border-2 border-[var(--border-strong)] group-hover:border-[var(--accent)] transition-colors duration-200 bg-[var(--surface-2)] shadow-lg">
          <Image
            src="/profile.png"
            alt="Nikhil Mishra"
            width={160}
            height={160}
            className="w-full h-full object-cover"
            priority
          />
        </div>
        <div className="absolute -bottom-2 -right-2 bg-[var(--surface)] border border-[var(--border)] rounded-full px-2.5 py-0.5 text-[11px] font-[family-name:var(--font-mono)] text-[var(--accent)] flex items-center gap-1.5 shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
          <span>online</span>
        </div>
      </div>
    </div>
  </section>
)

export default Hero
