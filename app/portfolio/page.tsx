import { Navbar } from '@/components/navbar'
import { Portfolio } from '@/components/portfolio'
import { Footer } from '@/components/footer'

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Portfolio hasBorder={false} />
      </main>
      <Footer />
    </div>
  )
}
