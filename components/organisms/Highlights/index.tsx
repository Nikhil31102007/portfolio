import SectionHeading from '@/components/molecules/SectionHeading'

const HIGHLIGHTS = [
  {
    prefix: '$ dsa --stats',
    title: '150+ LeetCode Problems Solved',
    desc: 'Demonstrated strong foundation in Data Structures & Algorithms with 150+ solved problems across graph algorithms, dynamic programming, and data structures.',
  },
  {
    prefix: '$ web --stack',
    title: 'Full-Stack Web Engineering',
    desc: 'Built full-stack web applications and REST APIs using React, Node.js, Express.js, TypeScript, PostgreSQL, and MongoDB with secure JWT auth and refresh token flows.',
  },
  {
    prefix: '$ ai --inference',
    title: 'AI & API Integration',
    desc: 'Integrated AI capabilities directly into application surfaces using the Hugging Face Inference API for dynamic reasoning and recommendations.',
  },
  {
    prefix: '$ git --contrib',
    title: 'Hackathons & Open Source',
    desc: 'Collaborated across agile engineering teams in hackathons (AMD Hackathon, NIT Delhi Hackathon, HackTheThrone) to deliver production-ready architectures under tight deadlines.',
  },
]

const Highlights = () => {
  return (
    <section className="relative py-16" id="highlights">
      <SectionHeading
        num="04"
        label="HIGHLIGHTS"
        title="Key Highlights"
        aside={
          <>
            ~/highlights
            <br />
            <span style={{ color: 'var(--text-faint)' }}>4 records found</span>
          </>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {HIGHLIGHTS.map((item, idx) => (
          <div
            key={idx}
            className="p-5 rounded-lg border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] transition-[border-color] duration-150"
          >
            <div className="font-[family-name:var(--font-mono)] text-[12px] text-[var(--accent)] mb-2">
              <span className="text-[var(--text-faint)]">&gt; </span>
              {item.prefix}
            </div>
            <h3 className="font-[family-name:var(--font-mono)] text-[15px] font-medium text-[var(--text-bright)] mb-2">
              {item.title}
            </h3>
            <p className="text-[13.5px] text-[var(--text-dim)] leading-[1.6]">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Highlights
