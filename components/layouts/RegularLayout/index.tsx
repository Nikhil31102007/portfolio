import Background from '@/components/organisms/Background'
import PillNav from '@/components/organisms/PillNav'
import TargetCursor from '@/components/organisms/TargetCursor'
import Footer from '@/components/organisms/Footer'

const navItems = [
  { id: 'top', href: '#top', label: 'home' },
  { id: 'skills', href: '#skills', label: 'skills' },
  { id: 'projects', href: '#projects', label: 'projects' },
  { id: 'education', href: '#education', label: 'education' },
  { id: 'highlights', href: '#highlights', label: 'highlights' },
  { id: 'contact', href: '#contact', label: 'contact' },
]

const RegularLayout = ({ children }: { children: React.ReactNode }) => (
  <>
    <Background />
    <TargetCursor
      spinDuration={2}
      hideDefaultCursor={true}
      parallaxOn={true}
    />
    <PillNav
      logo="/logo.svg"
      logoAlt="Nikhil.dev"
      items={navItems}
      initialLoadAnimation={true}
    />
    <main className="relative z-[1] max-w-[1200px] mx-auto px-4 md:px-8 pt-24 md:pt-28 pb-16">{children}</main>
    <Footer />
  </>
)

export default RegularLayout
