import { Link } from 'react-router-dom'
import LandingNav from '../components/layout/LandingNav'
import Footer from '../components/layout/Footer'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <LandingNav />
      <main className="mx-auto max-w-[900px] px-5 py-24 text-center sm:px-8">
        <p className="section-kicker">404</p>
        <h1 className="mt-4 font-serif text-[48px] leading-[1.1] text-ink sm:text-[64px]">This page took the day off.</h1>
        <p className="mx-auto mt-5 max-w-[560px] text-[17px] leading-[1.8] text-muted">
          The page you’re looking for doesn’t exist (or was eaten). Head back to the shop or design a custom cake.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link to="/" className="btn-primary">Go home</Link>
          <Link to="/products" className="btn-secondary">Browse cakes</Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}
