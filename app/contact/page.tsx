import { Navbar } from '@/components/navbar'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Contact hasBorder={false} />
      </main>
      <Footer />
    </div>
  )
}
