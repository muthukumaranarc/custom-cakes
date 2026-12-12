import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate, useSearchParams } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'

const links = [
  { label: 'Signature Cakes', to: '/products' },
  { label: 'Custom Studio', to: '/custom-cake' },
  { label: 'Our Craft', to: '/#craft' },
  { label: 'Orders', to: '/orders' },
  { label: 'Help', to: '/help' },
]

export default function LandingNav() {
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const searchInputRef = useRef(null)
  const navigate = useNavigate()
  const { cartCount, state } = useStore()

  useEffect(() => {
    setQuery(searchParams.get('q') || '')
  }, [searchParams])

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus()
    }
  }, [searchOpen])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        setSearchOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const submitSearch = (e) => {
    e.preventDefault()
    const trimmed = query.trim()
    setSearchOpen(false)
    setOpen(false)
    navigate(trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : '/products')
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-ivory/92 backdrop-blur-md">
      <div className="container-site flex h-[78px] items-center justify-between gap-4">
        <Link to="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-rose text-ivory transition-transform duration-300 group-hover:rotate-12">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9" strokeLinecap="round" />
            </svg>
          </span>
          <span className="font-serif text-[26px] font-medium leading-none tracking-[-0.02em] text-ink">
            Sugarloom
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {links.map((l) =>
            l.to.startsWith('/#') ? (
              <Link
                key={l.label}
                to={l.to}
                className="text-[14px] font-medium text-cocoa transition-colors hover:text-rose"
              >
                {l.label}
              </Link>
            ) : (
              <NavLink
                key={l.label}
                to={l.to}
                className={({ isActive }) =>
                  `relative py-1 text-[14px] font-medium transition-colors hover:text-rose ${
                    isActive
                      ? 'text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1.5px] after:bg-rose after:content-[""]'
                      : 'text-cocoa'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label={searchOpen ? 'Close search' : 'Search cakes'}
            aria-expanded={searchOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-cocoa transition-colors hover:bg-linen hover:text-ink"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" strokeLinecap="round" />
            </svg>
          </button>

          <Link
            to="/account"
            className="inline-flex items-center rounded-full px-3.5 py-2 text-[14px] font-medium text-cocoa transition-colors hover:bg-linen hover:text-ink"
          >
            {state.user?.signedIn ? 'Account' : 'Sign in'}
          </Link>

          <Link
            to="/cart"
            className="inline-flex items-center gap-2 rounded-full border border-line2 bg-white px-4 py-2 text-[14px] font-medium text-ink shadow-soft transition-all hover:border-ink"
            aria-label={`Cart, ${cartCount} items`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M6 8V6a6 6 0 1 1 12 0v2" />
              <path d="M3 8h18l-1 13H4L3 8Z" />
            </svg>
            <span className="tabular-nums">Bag ({cartCount})</span>
          </Link>

          <Link to="/custom-cake" className="btn-rose !px-5 !py-2.5 !text-[13px] ml-1">
            Design a Cake
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Link
            to="/cart"
            className="inline-flex items-center gap-1.5 rounded-full border border-line2 bg-white px-3.5 py-2 text-[13px] font-medium text-ink"
            aria-label={`Bag, ${cartCount} items`}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M6 8V6a6 6 0 1 1 12 0v2" />
              <path d="M3 8h18l-1 13H4L3 8Z" />
            </svg>
            <span className="tabular-nums">{cartCount}</span>
          </Link>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line2 bg-white text-ink"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              {open ? <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
            </svg>
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="hidden border-t border-line bg-white/95 backdrop-blur-md lg:block">
          <div className="container-site py-3.5">
            <form onSubmit={submitSearch} className="mx-auto flex max-w-[640px] items-center gap-3">
              <label htmlFor="header-cake-search" className="sr-only">Search cakes, flavors, or occasions</label>
              <input
                ref={searchInputRef}
                id="header-cake-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search signature cakes, flavors, or occasions (e.g. mango, chocolate, wedding)..."
                className="h-11 flex-1 rounded-full border border-line2 bg-ivory px-5 text-[14px] text-ink placeholder:text-soft outline-none focus:border-rose"
              />
              <button type="submit" className="btn-primary !py-2.5 !px-6">
                Search
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-[13px] font-medium text-muted hover:text-ink px-2"
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}

      {open && (
        <div id="mobile-nav" className="border-t border-line bg-ivory px-5 py-6 lg:hidden">
          <form onSubmit={submitSearch} className="mb-5 flex gap-2">
            <label htmlFor="mobile-cake-search" className="sr-only">Search cakes</label>
            <input
              id="mobile-cake-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search cakes or occasions..."
              className="h-11 flex-1 rounded-full border border-line2 bg-white px-4 text-[14px] text-ink placeholder:text-soft outline-none focus:border-rose"
            />
            <button type="submit" className="btn-primary !px-5 !py-2.5">Go</button>
          </form>

          <nav className="flex flex-col divide-y divide-line/70" aria-label="Mobile">
            {links.map((l) =>
              l.to.startsWith('/#') ? (
                <Link
                  key={l.label}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="py-3.5 text-[15px] font-medium text-ink"
                >
                  {l.label}
                </Link>
              ) : (
                <NavLink
                  key={l.label}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => `py-3.5 text-[15px] font-medium ${isActive ? 'text-rose' : 'text-ink'}`}
                >
                  {l.label}
                </NavLink>
              ),
            )}
            <Link to="/account" onClick={() => setOpen(false)} className="py-3.5 text-[15px] font-medium text-ink">
              {state.user?.signedIn ? 'Account' : 'Sign in'}
            </Link>
          </nav>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <Link to="/products" className="btn-secondary !px-4 !py-3 text-center" onClick={() => setOpen(false)}>
              Signature Cakes
            </Link>
            <Link to="/custom-cake" className="btn-rose !px-4 !py-3 text-center" onClick={() => setOpen(false)}>
              Design Cake
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
