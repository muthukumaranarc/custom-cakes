import { Link } from 'react-router-dom'
import LandingNav from '../components/layout/LandingNav'
import Footer from '../components/layout/Footer'

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-ivory text-ink">
      <LandingNav />
      <main className="container-site flex-1 py-24 text-center">
        <p className="section-kicker">404</p>
        <h1 className="mt-3 font-serif text-[44px] leading-[1.08] text-ink sm:text-[60px]">
          This slice has already been enjoyed.
        </h1>
        <p className="mx-auto mt-5 max-w-[520px] text-[16px] leading-[1.8] text-cocoa">
          The page you are looking for isn&apos;t on the menu. Head back home, browse signature cakes, or open our Custom Studio.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link to="/" className="btn-primary">Return Home</Link>
          <Link to="/products" className="btn-secondary">Browse Menu</Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}
