import LandingNav from './LandingNav'
import Footer from './Footer'

export default function ShopLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-ivory text-ink">
      <LandingNav />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
