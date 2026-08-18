import Link from 'next/link'
import { SITE_AUTHOR } from '@/lib/site'

const footLink = 'cursor-target hover:text-[var(--accent)] transition-colors'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-[1] max-w-[1200px] mx-auto px-4 md:px-8 border-t border-[var(--border)] pt-5 pb-8 font-[family-name:var(--font-mono)] text-[11.5px] text-[var(--text-dim)] flex justify-between items-center gap-4 flex-wrap">
      <div>
        <span>© {year} Nikhil Mishra</span>
        <span className="text-[var(--text-faint)]">
          {' '}
          · [nikhil.dev] · [iiit-una]
        </span>
      </div>
      <div className="flex gap-4">
        <Link href="#top" className={footLink}>
          [~/top]
        </Link>
        <Link href={SITE_AUTHOR.github} target="_blank" rel="noopener noreferrer" className={footLink}>
          [github]
        </Link>
        <Link href={SITE_AUTHOR.linkedin} target="_blank" rel="noopener noreferrer" className={footLink}>
          [linkedin]
        </Link>
        <Link href={SITE_AUTHOR.leetcode} target="_blank" rel="noopener noreferrer" className={footLink}>
          [leetcode]
        </Link>
      </div>
    </footer>
  )
}

export default Footer
