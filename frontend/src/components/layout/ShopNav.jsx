import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'

export default function ShopNav() {
  const { cartCount, state } = useStore()
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const [q, setQ] = useState(searchParams.get('q') || '')

  useEffect(() => {
    setQ(searchParams.get('q') || '')
  }, [searchParams])

  const onSubmit = (e) => {
    e.preventDefault()
    const query = q.trim()
    navigate(query ? `/products?q=${encodeURIComponent(query)}` : '/products')
  }

  const accountLabel = state.user?.signedIn ? 'Account' : 'Sign in'

  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-rose text-white">
            <span className="font-serif text-[17px] leading-none">*</span>
          </span>
          <span className="font-serif text-[28px] leading-none tracking-[-0.01em] text-ink">
            Sugarloom
          </span>
          <span className="ml-1 hidden rounded-[4px] border border-line2 px-[10px] py-[5px] text-[10px] font-semibold tracking-[0.08em] text-muted sm:inline-block">
            SHOP
          </span>
        </Link>

        <form onSubmit={onSubmit} className="hidden md:flex flex-1 max-w-[520px] items-center">
          <div className="relative w-full">
            <label htmlFor="shop-search" className="sr-only">Search products</label>
            <input
              id="shop-search"
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search for cakes, flavours, occasions..."
              className="h-11 w-full rounded-[6px] border border-line2 bg-paper pl-4 pr-12 text-[14px] text-ink placeholder:text-[#A6A6A1] outline-none focus:border-rose"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-[4px] bg-rose text-white hover:bg-roseDark"
              aria-label="Search"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </button>
          </div>
        </form>

        <div className="flex items-center gap-5 sm:gap-6 text-[14px] font-medium text-ink">
          <Link to="/account" className="hidden sm:inline hover:text-rose transition-colors">{accountLabel}</Link>
          <Link to="/orders" className="hover:text-rose transition-colors">Orders</Link>
          <Link to="/cart" className="hover:text-rose transition-colors flex items-center gap-2" aria-label={`Cart, ${cartCount} items`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M6 8V6a6 6 0 1 1 12 0v2" />
              <path d="M3 8h18l-1 13H4L3 8Z" />
            </svg>
            <span>Cart ({cartCount})</span>
          </Link>
        </div>
      </div>

      {/* Mobile search */}
      <div className="border-t border-line px-5 py-3 md:hidden">
        <form onSubmit={onSubmit} className="relative">
          <label htmlFor="shop-search-mobile" className="sr-only">Search products</label>
          <input
            id="shop-search-mobile"
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search cakes, flavours, occasions..."
            className="h-10 w-full rounded-[6px] border border-line2 bg-paper pl-4 pr-12 text-[14px] text-ink placeholder:text-[#A6A6A1] outline-none focus:border-rose"
          />
          <button
            type="submit"
            className="absolute right-1 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-[4px] bg-rose text-white"
            aria-label="Search"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>
        </form>
        {location.pathname !== '/products' && q.trim() && (
          <p className="mt-2 text-[12px] text-muted">Press enter to search products.</p>
        )}
      </div>
    </header>
  )
}
