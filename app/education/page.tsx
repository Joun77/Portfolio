import { Navbar } from '@/components/navbar'
import { Education } from '@/components/education'
import { Footer } from '@/components/footer'

export default function EducationPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Education hasBorder={false} />
      </main>
      <Footer />
    </div>
  )
}
