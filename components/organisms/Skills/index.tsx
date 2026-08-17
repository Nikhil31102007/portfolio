import SectionHeading from '@/components/molecules/SectionHeading'
import Tag from '@/components/atoms/Tag'

const SKILL_GROUPS = [
  {
    category: 'Languages',
    skills: ['JavaScript', 'TypeScript', 'C', 'C++'],
  },
  {
    category: 'Frontend',
    skills: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication', 'Refresh Tokens'],
  },
  {
    category: 'Databases',
    skills: ['MongoDB', 'PostgreSQL (Supabase)'],
  },
  {
    category: 'AI & APIs',
    skills: ['Hugging Face Inference API', 'RESTful API Design'],
  },
  {
    category: 'Developer Tools',
    skills: ['Git', 'GitHub', 'Linux', 'Postman', 'VS Code'],
  },
]

const Skills = () => {
  return (
    <section className="relative py-16" id="skills">
      <SectionHeading
        num="01"
        label="TECHNICAL SKILLS"
        title="Skills & Technologies"
        aside={
          <>
            ~/stack
            <br />
            <span style={{ color: 'var(--text-faint)' }}>core competencies</span>
          </>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.category}
            className="p-5 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] transition-colors"
          >
            <div className="font-[family-name:var(--font-mono)] text-[13px] text-[var(--accent)] font-medium mb-3 flex items-center gap-2">
              <span className="text-[var(--text-faint)]">&gt;</span>
              <span>{group.category}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <Tag key={skill} label={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
