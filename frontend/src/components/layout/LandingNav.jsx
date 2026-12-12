import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'

const links = [
  { label: 'Custom Cake', to: '/custom-cake' },
  { label: 'Products', to: '/products' },
  { label: 'Our Craft', to: '/#craft' },
  { label: 'Reviews', to: '/#reviews' },
  { label: 'Help', to: '/help' },
]

export default function LandingNav() {
  const [open, setOpen] = useState(false)
  const { cartCount, state } = useStore()

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[88px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-20">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-rose text-white">
            <span className="font-serif text-[18px] leading-none">*</span>
          </span>
          <span className="font-serif text-[28px] leading-none tracking-[-0.01em] text-ink">
            Sugarloom
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {links.map((l) =>
            l.to.startsWith('/#') ? (
              <a
                key={l.label}
                href={l.to}
                className="text-[14px] font-medium text-muted transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ) : (
              <NavLink
                key={l.label}
                to={l.to}
                className={({ isActive }) =>
                  `text-[14px] font-medium transition-colors hover:text-ink ${
                    isActive ? 'text-ink' : 'text-muted'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/cart"
            className="inline-flex items-center justify-center rounded-[6px] px-4 py-3 text-[14px] font-medium text-ink transition-colors hover:bg-cream"
            aria-label={`Cart, ${cartCount} items`}
          >
            Cart ({cartCount})
          </Link>
          <Link
            to="/account"
            className="inline-flex items-center justify-center rounded-[6px] px-4 py-3 text-[14px] font-medium text-ink transition-colors hover:bg-cream"
          >
            {state.user?.signedIn ? 'Account' : 'Sign in'}
          </Link>
          <Link to="/products" className="btn-primary !px-7 !py-3">
            Order Now
          </Link>
        </div>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-ink lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            {open ? (
              <path d="M6 6l12 12M18 6 6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-line bg-white px-5 py-5 lg:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile">
            {links.map((l) =>
              l.to.startsWith('/#') ? (
                <a
                  key={l.label}
                  href={l.to}
                  onClick={() => setOpen(false)}
                  className="text-[15px] font-medium text-muted"
                >
                  {l.label}
                </a>
              ) : (
                <NavLink
                  key={l.label}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="text-[15px] font-medium text-muted"
                >
                  {l.label}
                </NavLink>
              ),
            )}
            <div className="mt-2 flex flex-wrap gap-3">
              <Link to="/cart" className="btn-secondary !px-5 !py-3" onClick={() => setOpen(false)}>
                Cart ({cartCount})
              </Link>
              <Link to="/account" className="btn-secondary !px-5 !py-3" onClick={() => setOpen(false)}>
                {state.user?.signedIn ? 'Account' : 'Sign in'}
              </Link>
              <Link to="/products" className="btn-primary !px-5 !py-3" onClick={() => setOpen(false)}>
                Order Now
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
