import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import ShopLayout from '../components/layout/ShopLayout'
import ProductDetailModal from '../components/shop/ProductDetailModal'
import { products as allProducts } from '../data/products'
import { useStore } from '../context/StoreContext'
import { formatINR } from '../utils/format'

const categoryTabs = ['All Cakes', ...new Set(allProducts.map((p) => p.category))]
const dietaryOptions = ['Eggless', 'Sugar-Free', 'Gluten-Free']

export default function ProductsPage() {
  const { addProductToCart, toggleWishlist, state } = useStore()
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [selectedCategory, setSelectedCategory] = useState('All Cakes')
  const [dietary, setDietary] = useState([])
  const [deliveryOnly, setDeliveryOnly] = useState(false)
  const [sort, setSort] = useState('featured')
  const [activeProduct, setActiveProduct] = useState(null)

  useEffect(() => {
    setQuery(searchParams.get('q') || '')
  }, [searchParams])

  const toggleDietary = (value) => {
    setDietary((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]))
  }

  const products = useMemo(() => {
    let list = [...allProducts]
    const q = query.trim().toLowerCase()
    if (q) {
      list = list.filter((p) =>
        [p.name, p.category, p.note, p.tastingNotes, ...(p.dietary || [])]
          .join(' ')
          .toLowerCase()
          .includes(q),
      )
    }
    if (selectedCategory !== 'All Cakes') {
      list = list.filter((p) => p.category === selectedCategory)
    }
    if (dietary.length) {
      list = list.filter((p) => dietary.every((d) => p.dietary.includes(d)))
    }
    if (deliveryOnly) {
      list = list.filter((p) => p.deliveryKey === 'tomorrow')
    }

    if (sort === 'price-low') list.sort((a, b) => a.price - b.price)
    if (sort === 'price-high') list.sort((a, b) => b.price - a.price)
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating)
    return list
  }, [query, selectedCategory, dietary, deliveryOnly, sort])

  const hasActiveFilters =
    query.trim() !== '' || selectedCategory !== 'All Cakes' || dietary.length > 0 || deliveryOnly

  const clearFilters = () => {
    setQuery('')
    setSelectedCategory('All Cakes')
    setDietary([])
    setDeliveryOnly(false)
    setSort('featured')
    setSearchParams({})
  }

  return (
    <ShopLayout>
      {/* Editorial Menu Header */}
      <section className="border-b border-line bg-linen/60">
        <div className="container-site py-10 sm:py-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="section-kicker">Seasonal Menu</p>
              <h1 className="mt-2 font-serif text-[38px] leading-[1.08] tracking-[-0.02em] text-ink sm:text-[48px]">
                Signature Celebration Cakes
              </h1>
              <p className="mt-3 max-w-[560px] text-[15px] leading-[1.75] text-cocoa">
                Handcrafted daily in small batches. Select any cake to choose serving weight, eggless recipe, and custom plaque message.
              </p>
            </div>
            <Link to="/custom-cake" className="btn-secondary self-start lg:self-auto">
              Or Design From Scratch →
            </Link>
          </div>
        </div>
      </section>

      {/* Filter & Sort Controls */}
      <section className="border-b border-line bg-white/80">
        <div className="container-site py-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Cake categories">
              {categoryTabs.map((cat) => {
                const active = selectedCategory === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-4 py-2 text-[13px] font-medium transition-all ${
                      active
                        ? 'bg-ink text-ivory shadow-soft'
                        : 'border border-line2 bg-ivory/70 text-cocoa hover:border-ink hover:text-ink'
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>

            {/* Search & Sort */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 sm:w-[240px] sm:flex-none">
                <label htmlFor="catalog-search" className="sr-only">Filter cakes</label>
                <input
                  id="catalog-search"
                  type="text"
                  value={query}
                  onChange={(e) => {
                    const v = e.target.value
                    setQuery(v)
                    const next = new URLSearchParams(searchParams)
                    if (v.trim()) next.set('q', v.trim())
                    else next.delete('q')
                    setSearchParams(next, { replace: true })
                  }}
                  placeholder="Filter by flavor or theme..."
                  className="h-10 w-full rounded-full border border-line2 bg-ivory px-4 pr-9 text-[13px] text-ink placeholder:text-soft outline-none focus:border-rose"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('')
                      const next = new URLSearchParams(searchParams)
                      next.delete('q')
                      setSearchParams(next, { replace: true })
                    }}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] text-soft hover:text-ink"
                  >
                    ✕
                  </button>
                )}
              </div>

              <div className="relative">
                <label className="sr-only" htmlFor="sort">Sort cakes</label>
                <select
                  id="sort"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="h-10 rounded-full border border-line2 bg-white px-4 text-[13px] font-medium text-ink outline-none transition-colors focus:border-rose"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>
          </div>

          {/* Dietary & Tomorrow Delivery Row */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-[12px] font-medium text-muted">Preferences:</span>
              {dietaryOptions.map((d) => {
                const active = dietary.includes(d)
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => toggleDietary(d)}
                    aria-pressed={active}
                    className={`rounded-full border px-3.5 py-1 text-[12px] font-medium transition-colors ${
                      active
                        ? 'border-rose bg-blush text-roseDark'
                        : 'border-line bg-white text-cocoa hover:border-rose/50'
                    }`}
                  >
                    {d}
                  </button>
                )
              })}
              <button
                type="button"
                onClick={() => setDeliveryOnly((v) => !v)}
                aria-pressed={deliveryOnly}
                className={`rounded-full border px-3.5 py-1 text-[12px] font-medium transition-colors ${
                  deliveryOnly
                    ? 'border-rose bg-blush text-roseDark'
                    : 'border-line bg-white text-cocoa hover:border-rose/50'
                }`}
              >
                Next-day delivery
              </button>
            </div>

            <div className="flex items-center gap-4 text-[13px] text-muted">
              <span className="tabular-nums">
                Showing <strong className="text-ink">{products.length}</strong> of {allProducts.length} cakes
              </span>
              {hasActiveFilters && (
                <button type="button" onClick={clearFilters} className="font-medium text-rose hover:underline">
                  Reset all
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="container-site py-10 sm:py-14">
        {products.length === 0 ? (
          <div className="rounded-[22px] border border-line bg-white p-12 text-center shadow-soft">
            <p className="font-serif text-[28px] text-ink">No cakes match those filters</p>
            <p className="mt-2 text-[14px] text-cocoa">
              Try resetting your filters or build a bespoke recipe in our Custom Studio.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={clearFilters} className="btn-primary">
                Reset Filters
              </button>
              <Link to="/custom-cake" className="btn-secondary">
                Open Custom Studio
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => {
              const wished = !!state.wishlist[p.id]
              return (
                <article
                  key={p.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-[20px] border border-line bg-white p-3.5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
                >
                  <div>
                    <div className="relative aspect-square overflow-hidden rounded-[14px] bg-linen">
                      <button
                        type="button"
                        onClick={() => setActiveProduct(p)}
                        className="block h-full w-full text-left focus:outline-none"
                        aria-label={`Inspect ${p.name}`}
                      >
                        <img
                          src={p.image}
                          alt={p.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      </button>

                      {p.badge && (
                        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-ivory/95 px-3 py-1 text-[11px] font-semibold tracking-[0.04em] text-ink shadow-soft backdrop-blur-sm">
                          {p.badge}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => toggleWishlist(p.id)}
                        aria-label={wished ? 'Remove from saved' : 'Save cake'}
                        aria-pressed={wished}
                        className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/95 text-[16px] shadow-soft backdrop-blur-sm transition-transform hover:scale-105"
                      >
                        <span className={wished ? 'text-rose' : 'text-cocoa'}>{wished ? '♥' : '♡'}</span>
                      </button>
                    </div>

                    <div className="px-2 pt-4">
                      <div className="flex items-center justify-between gap-2 text-[12px] text-muted">
                        <span>{p.category}</span>
                        <span className="inline-flex items-center gap-1 font-medium text-ink tabular-nums">
                          <span className="text-gold">★</span> {p.rating}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveProduct(p)}
                        className="mt-1.5 block text-left"
                      >
                        <h2 className="font-serif text-[22px] leading-[1.2] text-ink transition-colors group-hover:text-rose">
                          {p.name}
                        </h2>
                      </button>

                      <p className="mt-2 line-clamp-2 text-[13px] leading-[1.6] text-cocoa">
                        {p.tastingNotes}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 px-2 pb-1">
                    <div className="flex items-center justify-between border-t border-line/80 pt-4">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.08em] text-muted">
                          {p.weights?.[1]?.label || '1 kg'} · {p.note}
                        </p>
                        <p className="mt-0.5 font-serif text-[23px] leading-none text-ink tabular-nums">
                          {formatINR(p.price)}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveProduct(p)}
                          className="rounded-full border border-line2 px-3.5 py-2 text-[12px] font-semibold text-ink transition-colors hover:border-ink"
                        >
                          Options
                        </button>
                        <button
                          type="button"
                          onClick={() => addProductToCart(p.id, 1)}
                          className="rounded-full bg-ink px-4 py-2 text-[12px] font-semibold text-ivory transition-colors hover:bg-rose"
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>

      <ProductDetailModal product={activeProduct} onClose={() => setActiveProduct(null)} />
    </ShopLayout>
  )
}
