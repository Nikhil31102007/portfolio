import RegularLayout from '@/components/layouts/RegularLayout'
import Hero from '@/components/organisms/Hero'
import Skills from '@/components/organisms/Skills'
import Projects from '@/components/organisms/Projects'
import Education from '@/components/organisms/Education'
import Highlights from '@/components/organisms/Highlights'
import CodingProfiles from '@/components/organisms/CodingProfiles'
import Contact from '@/components/organisms/Contact'

export default function Page() {
  return (
    <RegularLayout>
      <Hero />
      <Skills />
      <Projects />
      <Education />
      <Highlights />
      <CodingProfiles />
      <Contact />
    </RegularLayout>
  )
}
