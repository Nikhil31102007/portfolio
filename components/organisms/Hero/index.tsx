import { SITE_AUTHOR } from '@/lib/site'
import HeroConstellation from './HeroConstellation'

const Hero = () => (
  <section className="pt-6 pb-12 relative" id="top">
    <div className="flex flex-col-reverse lg:flex-row items-start lg:items-center justify-between gap-8 w-full max-w-[1200px]">
      <div className="flex-1 max-w-[600px]">
        {/* Kali Linux Prompt Header */}
        <div className="font-[family-name:var(--font-mono)] text-[12.5px] leading-snug mb-3.5">
          <div className="text-[var(--accent)] font-semibold">
            ┌──(nikhil㉿kali)-[~/portfolio]
          </div>
          <div className="text-[var(--text-dim)]">
            <span className="text-[var(--accent)] font-bold">└─$ </span>
            <span className="text-[var(--text-bright)]">whoami --verbose</span>
          </div>
        </div>

        <h1 className="font-[family-name:var(--font-mono)] text-[clamp(30px,4.5vw,50px)] font-bold tracking-[-0.035em] text-[var(--text-bright)] leading-[1.1] mb-2.5">
          Nikhil <span className="text-[var(--accent)]">Mishra</span>
        </h1>

        <p className="font-[family-name:var(--font-mono)] text-[clamp(15px,1.8vw,18px)] text-[var(--accent)] tracking-[-0.01em] mb-3.5 font-medium">
          Full-Stack Developer | Backend Engineer
        </p>

        <p className="text-[14px] font-[family-name:var(--font-mono)] text-[var(--text-dim)] mb-4.5">
          <span className="text-[var(--text-faint)]">[sys::edu] </span>
          B.Tech in Computer Science &amp; Engineering ·{' '}
          <span className="text-[var(--text-bright)]">
            IIIT Una (2025–2029)
          </span>
        </p>

        <p className="text-[14.5px] text-[var(--text)] leading-[1.65] mb-6 font-[family-name:var(--font-mono)]">
          Full-Stack Developer engineering scalable web architectures with React, Node.js, Express.js,
          and Tailwind CSS. Experienced in designing REST APIs, implementing secure JWT auth pipelines with
          refresh token rotation, and integrating AI models via the Hugging Face Inference API. Focused on
          backend systems, Linux tooling, and distributed cloud performance.
        </p>

        <div className="flex flex-wrap gap-3 items-center">
          <a
            href="#projects"
            className="cursor-target relative font-[family-name:var(--font-mono)] whitespace-nowrap shrink-0 transition-[border-color,background,transform,color] duration-[180ms] active:translate-y-px cursor-pointer inline-flex items-center gap-2 py-3 px-5 text-[13px] tracking-[-0.005em] rounded-lg border border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)] font-semibold hover:bg-transparent hover:border-[var(--accent)] hover:text-[var(--accent)] hover:shadow-[0_0_24px_-4px_var(--accent-glow)]"
          >
            [ ./view-projects.sh ]
          </a>
          <a
            href="#contact"
            className="cursor-target relative font-[family-name:var(--font-mono)] whitespace-nowrap shrink-0 transition-[border-color,background,transform,color] duration-[180ms] active:translate-y-px cursor-pointer inline-flex items-center gap-2 py-3 px-5 text-[13px] tracking-[-0.005em] rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-bright)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            [ ./contact-me.sh ]
          </a>
        </div>

        <div className="mt-6 flex flex-wrap gap-2.5 font-[family-name:var(--font-mono)] text-[12.5px]">
          <a
            href={SITE_AUTHOR.github}
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-target inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-150"
          >
            <span>[git::github]</span>
            <span className="text-[11px] opacity-70">↗</span>
          </a>
          <a
            href={SITE_AUTHOR.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-target inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-150"
          >
            <span>[net::linkedin]</span>
            <span className="text-[11px] opacity-70">↗</span>
          </a>
          <a
            href={SITE_AUTHOR.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-target inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-150"
          >
            <span>[dsa::leetcode]</span>
            <span className="text-[11px] opacity-70">↗</span>
          </a>
          <a
            href={`mailto:${SITE_AUTHOR.email}`}
            className="cursor-target inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-150"
          >
            <span>[smtp::email]</span>
            <span className="text-[11px] opacity-70">↗</span>
          </a>
        </div>
      </div>

      {/* Right Side: Interactive Technology Particle Constellation */}
      <div className="relative w-full lg:w-[540px] xl:w-[600px] shrink-0 flex items-center justify-center">
        <HeroConstellation />
      </div>
    </div>
  </section>
)

export default Hero
