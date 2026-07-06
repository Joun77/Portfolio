import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { Experience } from '@/components/experience'
import { Education } from '@/components/education'
import { PortfolioPreview } from '@/components/portfolio-preview'
import { Skills } from '@/components/skills'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'

export default function Page() {
  return (
    <div id="top" className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Experience limit={2} showViewAll />
        <Education />
        <PortfolioPreview limit={3} />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
