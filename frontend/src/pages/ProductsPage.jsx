import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ShopLayout from '../components/layout/ShopLayout'
import { products as allProducts } from '../data/products'
import { useStore } from '../context/StoreContext'
import { formatINR, calcDiscountPercent } from '../utils/format'

const ratingOptions = [
  { label: '4★ & Up', value: 4 },
  { label: '3★ & Up', value: 3 },
  { label: '2★ & Up', value: 2 },
]

const priceOptions = [
  { label: 'Under ₹500', min: 0, max: 500 },
  { label: '₹500 - ₹1,000', min: 500, max: 1000 },
  { label: '₹1,000 - ₹2,000', min: 1000, max: 2000 },
  { label: '₹2,000 - ₹5,000', min: 2000, max: 5000 },
  { label: 'Over ₹5,000', min: 5000, max: Infinity },
]

const categoryOptions = [...new Set(allProducts.map((p) => p.category))]
const dietaryOptions = ['Eggless', 'Sugar-Free', 'Gluten-Free']

function Stars({ value }) {
  const full = Math.floor(value)
  return (
    <span className="text-gold text-[14px] tracking-[1px]" aria-label={`${value} out of 5 stars`}>
      {'★'.repeat(full)}
      {'☆'.repeat(5 - full)}
    </span>
  )
}

export default function ProductsPage() {
  const { addProductToCart, toggleWishlist, state } = useStore()
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [sort, setSort] = useState('featured')
  const [delivery, setDelivery] = useState([])
  const [minRating, setMinRating] = useState(0)
  const [priceRange, setPriceRange] = useState(null)
  const [categories, setCategories] = useState([])
  const [dietary, setDietary] = useState([])
  const [dealsOnly, setDealsOnly] = useState(false)
  const [inStockOnly, setInStockOnly] = useState(false)
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')

  useEffect(() => {
    setQuery(searchParams.get('q') || '')
  }, [searchParams])

  const toggle = (list, setList, value) => {
    setList((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]))
  }

  const products = useMemo(() => {
    let list = [...allProducts]
    const q = query.trim().toLowerCase()
    if (q) {
      list = list.filter((p) =>
        [p.name, p.category, p.note, ...(p.dietary || [])].join(' ').toLowerCase().includes(q),
      )
    }
    if (delivery.includes('tomorrow')) list = list.filter((p) => p.delivery.toLowerCase().includes('tomorrow'))
    if (delivery.includes('2days')) list = list.filter((p) => p.delivery.toLowerCase().includes('2 days'))
    if (minRating) list = list.filter((p) => p.rating >= minRating)
    if (priceRange) list = list.filter((p) => p.price >= priceRange.min && p.price < priceRange.max)
    if (minPrice !== '') list = list.filter((p) => p.price >= Number(minPrice))
    if (maxPrice !== '') list = list.filter((p) => p.price <= Number(maxPrice))
    if (categories.length) list = list.filter((p) => categories.includes(p.category))
    if (dietary.length) list = list.filter((p) => dietary.some((d) => p.dietary.includes(d)))
    if (dealsOnly) list = list.filter((p) => p.discount)
    if (inStockOnly) list = list.filter((p) => p.inStock !== false)

    if (sort === 'price-low') list.sort((a, b) => a.price - b.price)
    if (sort === 'price-high') list.sort((a, b) => b.price - a.price)
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating)
    return list
  }, [query, sort, delivery, minRating, priceRange, categories, dietary, dealsOnly, inStockOnly, minPrice, maxPrice])

  const clearFilters = () => {
    setDelivery([])
    setMinRating(0)
    setPriceRange(null)
    setCategories([])
    setDietary([])
    setDealsOnly(false)
    setInStockOnly(false)
    setMinPrice('')
    setMaxPrice('')
    setQuery('')
    setSearchParams({})
  }

  const applyManualPrice = () => {
    // manual min/max is already applied via state; this button makes intent explicit on mobile
    setPriceRange(null)
  }

  const activeQuery = query.trim()

  return (
    <ShopLayout>
      <div className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p className="text-[14px] text-muted">
            <span className="text-ink font-medium">{products.length}</span> of {allProducts.length} products
            {activeQuery ? (
              <>
                {' '}for <span className="font-semibold text-rose">&quot;{activeQuery}&quot;</span>
              </>
            ) : (
              <> in <span className="font-semibold text-rose">Custom Cakes</span></>
            )}
          </p>
          <div className="flex items-center gap-3">
            <label className="text-[14px] text-muted" htmlFor="sort">Sort by:</label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="h-10 rounded-[6px] border border-line2 bg-white px-3 text-[14px] text-ink outline-none focus:border-rose"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Customer Rating</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 py-6 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-8 lg:flex-row">
          <aside className="w-full shrink-0 lg:w-[260px]">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-[22px] font-serif text-ink">Filters</h2>
              <button onClick={clearFilters} className="text-[13px] text-link hover:underline">Clear all</button>
            </div>

            <div className="space-y-6">
              <FilterBlock title="Search">
                <label className="sr-only" htmlFor="product-search">Search products</label>
                <input
                  id="product-search"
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
                  placeholder="Search cakes..."
                  className="h-10 w-full rounded-[6px] border border-line2 bg-white px-3 text-[14px] outline-none focus:border-rose"
                />
              </FilterBlock>

              <FilterBlock title="Delivery Day">
                <label className="flex items-center gap-3 text-[14px] text-ink/85">
                  <input type="checkbox" className="h-4 w-4 accent-rose" checked={delivery.includes('tomorrow')} onChange={() => toggle(delivery, setDelivery, 'tomorrow')} />
                  Get It by Tomorrow
                </label>
                <label className="mt-3 flex items-center gap-3 text-[14px] text-ink/85">
                  <input type="checkbox" className="h-4 w-4 accent-rose" checked={delivery.includes('2days')} onChange={() => toggle(delivery, setDelivery, '2days')} />
                  Get It in 2 Days
                </label>
              </FilterBlock>

              <FilterBlock title="Customer Reviews">
                {ratingOptions.map((r) => (
                  <button
                    key={r.value}
                    onClick={() => setMinRating((v) => (v === r.value ? 0 : r.value))}
                    className={`mt-2 flex w-full items-center gap-2 text-[14px] ${minRating === r.value ? 'text-ink font-medium' : 'text-muted hover:text-ink'}`}
                  >
                    <span className="text-gold">{'★'.repeat(r.value)}{'☆'.repeat(5 - r.value)}</span>
                    <span>&amp; Up</span>
                  </button>
                ))}
              </FilterBlock>

              <FilterBlock title="Price">
                {priceOptions.map((p) => (
                  <button
                    key={p.label}
                    onClick={() => { setPriceRange((v) => (v?.label === p.label ? null : p)); setMinPrice(''); setMaxPrice('') }}
                    className={`block mt-2 text-[14px] text-left ${priceRange?.label === p.label ? 'text-rose font-medium' : 'text-muted hover:text-ink'}`}
                  >
                    {p.label}
                  </button>
                ))}
                <div className="mt-4 flex items-center gap-2">
                  <label className="sr-only" htmlFor="min-price">Min price</label>
                  <input id="min-price" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder="Min" inputMode="numeric" className="h-9 w-[72px] rounded-[4px] border border-line2 px-3 text-[13px] outline-none focus:border-rose" />
                  <label className="sr-only" htmlFor="max-price">Max price</label>
                  <input id="max-price" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="Max" inputMode="numeric" className="h-9 w-[72px] rounded-[4px] border border-line2 px-3 text-[13px] outline-none focus:border-rose" />
                  <button onClick={applyManualPrice} className="h-9 rounded-[4px] border border-line2 px-3 text-[13px] font-medium text-ink hover:bg-cream">Go</button>
                </div>
              </FilterBlock>

              <FilterBlock title="Category">
                {categoryOptions.map((c) => (
                  <label key={c} className="mt-3 flex items-center gap-3 text-[14px] text-ink/85">
                    <input type="checkbox" className="h-4 w-4 accent-rose" checked={categories.includes(c)} onChange={() => toggle(categories, setCategories, c)} />
                    {c}
                  </label>
                ))}
              </FilterBlock>

              <FilterBlock title="Dietary Preference">
                {dietaryOptions.map((d) => (
                  <label key={d} className="mt-3 flex items-center gap-3 text-[14px] text-ink/85">
                    <input type="checkbox" className="h-4 w-4 accent-rose" checked={dietary.includes(d)} onChange={() => toggle(dietary, setDietary, d)} />
                    {d}
                  </label>
                ))}
              </FilterBlock>

              <FilterBlock title="Deals & Availability" last>
                <label className="flex items-center gap-3 text-[14px] text-ink/85">
                  <input type="checkbox" className="h-4 w-4 accent-rose" checked={dealsOnly} onChange={(e) => setDealsOnly(e.target.checked)} />
                  Discounts Available
                </label>
                <label className="mt-3 flex items-center gap-3 text-[14px] text-ink/85">
                  <input type="checkbox" className="h-4 w-4 accent-rose" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} />
                  In Stock Only
                </label>
              </FilterBlock>
            </div>
          </aside>

          <section className="min-w-0 flex-1">
            <div className="mb-5 flex items-end justify-between gap-4">
              <h1 className="font-serif text-[32px] text-ink">Results</h1>
              <p className="hidden text-[13px] text-muted sm:block">Prices shown are estimates. Final quote confirmed at checkout.</p>
            </div>

            {products.length === 0 ? (
              <div className="rounded-[10px] border border-line bg-paper p-10 text-center">
                <p className="font-serif text-[24px] text-ink">No cakes match these filters</p>
                <p className="mt-2 text-[14px] text-muted">Try clearing a filter or searching for something else.</p>
                <button onClick={clearFilters} className="btn-primary mt-6">Clear filters</button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {products.map((p) => {
                  const wished = !!state.wishlist[p.id]
                  return (
                    <article key={p.id} className="group rounded-[8px] border border-line bg-white overflow-hidden hover:shadow-soft transition-shadow">
                      <div className="relative bg-paper aspect-square overflow-hidden">
                        <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
                        {p.badge && (
                          <span className="absolute left-3 top-3 rounded-[4px] bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-ink shadow-soft">
                            {p.badge}
                          </span>
                        )}
                        <button
                          onClick={() => toggleWishlist(p.id)}
                          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
                          aria-pressed={wished}
                          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[16px] shadow-soft hover:text-rose"
                        >
                          <span className={wished ? 'text-rose' : 'text-muted'}>{wished ? '♥' : '♡'}</span>
                        </button>
                      </div>
                      <div className="p-4">
                        <h3 className="text-[17px] font-medium leading-[1.4] text-ink min-h-[44px]">{p.name}</h3>
                        <div className="mt-2 flex items-center gap-2">
                          <Stars value={p.rating} />
                          <span className="text-[13px] font-medium text-ink">{p.rating}</span>
                          <span className="text-[13px] text-soft">({p.reviews})</span>
                        </div>
                        <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                          <span className="text-[24px] font-semibold text-ink">{formatINR(p.price)}</span>
                          <span className="text-[13px] text-soft">M.R.P:</span>
                          <span className="text-[13px] text-soft line-through">{formatINR(p.mrp)}</span>
                          <span className="text-[13px] font-medium text-success">
                            ({calcDiscountPercent(p.mrp, p.price)}% off)
                          </span>
                        </div>
                        <p className="mt-2 text-[13px] font-medium text-ink/80">{p.delivery}</p>
                        <p className="mt-1 text-[13px] text-muted">{p.note}</p>
                        <button
                          onClick={() => addProductToCart(p.id, 1)}
                          className="mt-4 inline-flex items-center justify-center rounded-full bg-[#F7E7D9] px-5 py-2.5 text-[14px] font-medium text-ink hover:bg-[#F0DACA] transition-colors"
                        >
                          Add to cart
                        </button>
                      </div>
                    </article>
                  )
                })}
              </div>
            )}
          </section>
        </div>
      </div>
    </ShopLayout>
  )
}

function FilterBlock({ title, children, last }) {
  return (
    <div className={last ? '' : 'border-b border-line pb-6'}>
      <h3 className="text-[15px] font-semibold text-ink">{title}</h3>
      <div className="mt-3">{children}</div>
    </div>
  )
}
