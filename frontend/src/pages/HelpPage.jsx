import { useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import ShopLayout from '../components/layout/ShopLayout'

const supportCards = [
  { title: 'WhatsApp support', text: 'Fastest help for orders & custom cakes.', action: 'Message us', href: 'https://wa.me/919876543210' },
  { title: 'Call us', text: 'Mon–Sat, 9 AM – 7 PM. +91 98765 43210', action: 'Call now', href: 'tel:+919876543210' },
  { title: 'Email support', text: 'We reply within 24 hours.', action: 'hello@sugarloom.com', href: 'mailto:hello@sugarloom.com' },
  { title: 'Order help', text: 'Track, cancel (demo), or ask about an order.', action: 'Go to orders', href: '/orders', internal: true },
]

const faqs = [
  {
    q: 'How do I place a custom cake order?',
    a: 'Choose a cake from Products or click "Design Your Cake". Share your size, flavour, theme, and delivery date. We will confirm the design and price before baking (backend confirmation in production).',
  },
  {
    q: 'Can I track my order?',
    a: 'Yes. Go to My Orders to see status updates from order placed to delivery. In this demo, order status is sample/local data.',
  },
  {
    q: 'What is the cancellation and refund policy?',
    a: 'Orders can be cancelled within 2 hours of placing them for a full refund (policy example). For custom cakes already in preparation, a partial refund may apply. Contact support and we’ll help right away.',
  },
  {
    q: 'Do you offer eggless or sugar-free cakes?',
    a: 'Absolutely. Many of our cakes have eggless, sugar-free, and gluten-free options. You can select dietary preferences in the Custom Cake builder or filter products by dietary preference.',
  },
  {
    q: 'How do I change my delivery address?',
    a: 'If your order hasn’t gone out for delivery yet, contact us via WhatsApp with your order number and the new address. In production this will be editable from the order page when eligible.',
  },
]

const topics = [
  { label: 'Orders & tracking', to: '/orders' },
  { label: 'Custom cake builder', to: '/custom-cake' },
  { label: 'Browse products', to: '/products' },
  { label: 'Cart & checkout (demo)', to: '/cart' },
  { label: 'Feedback', to: '/feedback' },
  { label: 'Account (demo)', to: '/account' },
]

export default function HelpPage() {
  const location = useLocation()
  const [search, setSearch] = useState('')
  const [openIndex, setOpenIndex] = useState(0)
  const orderId = location.state?.orderId

  const filteredFaqs = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return faqs
    return faqs.filter((f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q))
  }, [search])

  return (
    <ShopLayout>
      <div className="bg-cream border-b border-line">
        <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-10 text-center">
          <h1 className="font-serif text-[42px] leading-[1.1] text-ink sm:text-[48px]">How can we help you?</h1>
          <p className="mt-4 text-[16px] text-muted">Find answers, track orders, or reach our support team.</p>
          {orderId && <p className="mt-3 text-[14px] text-ink">Support context: <span className="font-medium">{orderId}</span></p>}
          <div className="mx-auto mt-8 max-w-[640px]">
            <div className="relative">
              <label htmlFor="help-search" className="sr-only">Search help topics</label>
              <input
                id="help-search"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search help topics (e.g. delivery, refund, custom cake)..."
                className="h-[52px] w-full rounded-[8px] border border-line2 bg-white pl-5 pr-14 text-[15px] text-ink placeholder:text-[#A6A6A1] outline-none focus:border-rose shadow-soft"
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-10">
        <div>
          <h2 className="font-serif text-[28px] text-ink">Customer support</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {supportCards.map((c) => {
              const className = "rounded-[10px] border border-line bg-white p-6 hover:shadow-soft hover:border-rose/30 transition-all group"
              const content = (
                <>
                  <h3 className="text-[20px] font-semibold text-ink">{c.title}</h3>
                  <p className="mt-3 text-[14px] leading-[1.7] text-muted min-h-[44px]">{c.text}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[14px] font-medium text-rose group-hover:gap-3 transition-all">
                    {c.action} <span aria-hidden="true">→</span>
                  </span>
                </>
              )
              return c.internal ? (
                <Link key={c.title} to={c.href} className={className}>{content}</Link>
              ) : (
                <a key={c.title} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel={c.href.startsWith('http') ? 'noreferrer' : undefined} className={className}>
                  {content}
                </a>
              )
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-8 xl:grid-cols-[minmax(0,1fr)_420px] items-start">
          <div className="rounded-[10px] border border-line bg-white p-6 sm:p-8">
            <h2 className="font-serif text-[28px] text-ink">Frequently asked questions</h2>
            <div className="mt-6 divide-y divide-line">
              {filteredFaqs.length === 0 ? (
                <p className="py-8 text-[15px] text-muted">No results for &quot;{search}&quot;. Try a different keyword or contact us directly.</p>
              ) : (
                filteredFaqs.map((faq) => {
                  const realIndex = faqs.indexOf(faq)
                  const open = openIndex === realIndex
                  return (
                    <div key={faq.q} className="py-1">
                      <button
                        onClick={() => setOpenIndex(open ? -1 : realIndex)}
                        className="flex w-full items-center justify-between gap-4 py-4 text-left"
                        aria-expanded={open}
                      >
                        <span className="text-[16px] font-medium text-ink">{faq.q}</span>
                        <span className={`shrink-0 text-[22px] leading-none text-muted transition-transform ${open ? 'rotate-45' : ''}`}>+</span>
                      </button>
                      {open && <p className="pb-5 pr-8 text-[15px] leading-[1.85] text-muted">{faq.a}</p>}
                    </div>
                  )
                })
              )}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[10px] border border-line bg-white p-6">
              <h2 className="font-serif text-[24px] text-ink">Browse help topics</h2>
              <nav className="mt-5 divide-y divide-line" aria-label="Help topics">
                {topics.map((t) => (
                  <Link key={t.label} to={t.to} className="flex items-center justify-between gap-4 py-3.5 text-[15px] text-ink/85 hover:text-rose transition-colors">
                    <span>{t.label}</span>
                    <span className="text-muted" aria-hidden="true">›</span>
                  </Link>
                ))}
              </nav>
            </div>

            <div className="rounded-[10px] border border-line bg-blush/40 p-6">
              <h2 className="font-serif text-[24px] text-ink">Order issue?</h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-muted">
                If your cake arrived damaged or incorrect, contact us within 2 hours of delivery with photos. We will make it right.
              </p>
              <a
                href={`mailto:hello@sugarloom.com?subject=${encodeURIComponent(`Order Issue${orderId ? ` - ${orderId}` : ''}`)}`}
                className="mt-5 inline-flex items-center justify-center rounded-[6px] border border-line2 bg-white px-5 py-3 text-[14px] font-medium text-ink hover:bg-cream transition-colors"
              >
                Report an issue
              </a>
            </div>
          </aside>
        </div>
      </div>
    </ShopLayout>
  )
}
