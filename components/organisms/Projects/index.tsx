import ProjectCard, { type ProjectData } from '@/components/organisms/ProjectCard'
import SectionHeading from '@/components/molecules/SectionHeading'

const PROJECTS: ProjectData[] = [
  {
    num: '01',
    title: 'TechNavigator',
    subtitle: 'AI Laptop Recommendation Platform',
    role: 'Full-Stack · Hackathon',
    desc: 'Full-stack application recommending optimal laptops based on user budget, purpose, and specific computing requirements.',
    bullets: [
      'Integrated Hugging Face Inference API to generate concise AI recommendation reasoning',
      'Engineered a responsive React frontend with Tailwind CSS and a RESTful Express.js backend',
      'Designed clean API contracts to connect frontend and backend services efficiently',
    ],
    tags: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'Hugging Face API'],
    links: [
      { label: 'frontend repo', href: 'https://github.com/Nikhil31102007/AMD-Hackathon-Frontend' },
      { label: 'backend repo', href: 'https://github.com/Nikhil31102007/AMD-Hackathon-Backend' },
    ],
  },
  {
    num: '02',
    title: 'Cache Proxy',
    subtitle: 'CLI-Based HTTP Caching Proxy Server',
    role: 'Solo · CLI Tool',
    desc: 'Lightweight HTTP caching proxy CLI and background server preventing redundant requests to external APIs with automatic cache expiration and background refresh strategies.',
    bullets: [
      'Built with Commander.js CLI, background Express server, and per-port PID tracking across platforms',
      'Supports configurable TTL, lazy cache re-fetching, and automated background refresh scanning',
      'Full lifecycle testing script verifying cache hit/miss semantics and memory stats',
    ],
    tags: ['Node.js', 'TypeScript', 'Express', 'Commander.js', 'CLI'],
    links: [
      { label: 'github repo', href: 'https://github.com/Nikhil31102007/cache-proxy' },
    ],
  },
  {
    num: '03',
    title: 'DealPool Backend',
    subtitle: 'Hyperlocal Resource & Skill Exchange API',
    role: 'Team · Backend',
    desc: 'REST API powering a hyperlocal resource & skill exchange network with custody tracking, double-entry wallet escrow, and dispute arbitration.',
    bullets: [
      'PostGIS spatial queries for nearby deals and offers with geographic radius filtering',
      'Strict financial invariants with database row locking (FOR UPDATE) for escrow deposits',
      'Automated settlement cron job enforcing 24h dispute windows and custody chains',
    ],
    tags: ['Express 5', 'TypeScript', 'PostgreSQL', 'Supabase', 'Firebase Auth', 'PostGIS'],
    links: [
      { label: 'github repo', href: 'https://github.com/Nikhil31102007/deadpool/' },
    ],
  },
  {
    num: '04',
    title: 'Auth Test',
    subtitle: 'JWT Authentication REST API',
    role: 'Solo · Backend',
    desc: 'Secure authentication backend implementation using Node.js, Express.js, and MongoDB.',
    bullets: [
      'Implemented JWT access tokens, refresh token rotation, and bcrypt password hashing',
      'Built protected routes secured by custom authentication middleware',
      'Structured using RESTful design principles for a clean and scalable API architecture',
    ],
    tags: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'bcrypt'],
    links: [
      { label: 'github repo', href: 'https://github.com/Nikhil31102007/Auth-test' },
    ],
  },
  {
    num: '05',
    title: 'Repo Analysis Pipeline',
    subtitle: 'Automated Codebase Analysis (Hackathon)',
    role: 'Team · Backend · Hackathon',
    desc: 'Backend pipeline that clones repositories in isolated environments, analyzes code metrics, and generates automated pull requests.',
    bullets: [
      'Implemented JWT authentication middleware and secure refresh token flow',
      'Automated repository cloning with isolated naming for parallel analysis runs',
      'Managed pipeline data persistence using Supabase PostgreSQL tables',
    ],
    tags: ['Node.js', 'Express.js', 'JWT', 'Supabase', 'PostgreSQL'],
    links: [
      { label: 'github repo', href: 'https://github.com/ProgrammerSannidhya/NIT-Delhi-Hackathon' },
    ],
  },
  {
    num: '06',
    title: 'HackTheThrone',
    subtitle: 'Hackathon UI & Component System',
    role: 'Team · Frontend · Hackathon',
    desc: 'Interactive hackathon project interface built with React and TypeScript.',
    bullets: [
      'Engineered modular, responsive UI components with clean state management',
      'Collaborated within an agile team using Git and GitHub under tight hackathon deadlines',
    ],
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Git'],
    links: [
      { label: 'github repo', href: 'https://github.com/DevBoiAgru/HackTheThrone' },
    ],
  },
]

const Projects = () => {
  return (
    <section className="relative py-16" id="projects">
      <SectionHeading
        num="02"
        label="FEATURED WORK"
        title="Selected Projects"
        aside={
          <>
            ~/projects
            <br />
            <span style={{ color: 'var(--text-faint)' }}>{PROJECTS.length} projects showcased</span>
          </>
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.num} project={project} />
        ))}
      </div>
    </section>
  )
}

export default Projects
