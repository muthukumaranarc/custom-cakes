import { useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import ShopLayout from '../components/layout/ShopLayout'

const supportCards = [
  { title: 'WhatsApp Studio', text: 'Fastest way to share sketches or adjust a slot.', action: 'Message us', href: 'https://wa.me/919876543210' },
  { title: 'Call Atelier', text: 'Tue–Sun, 9 AM – 8 PM · +91 98765 43210', action: 'Call now', href: 'tel:+919876543210' },
  { title: 'Email Concierge', text: 'Detailed wedding & corporate quotes within 24h.', action: 'hello@sugarloom.com', href: 'mailto:hello@sugarloom.com' },
  { title: 'Order Status', text: 'Check baking & chilled delivery progress.', action: 'Go to orders', href: '/orders', internal: true },
]

const faqs = [
  {
    q: 'How far in advance should I order a custom cake?',
    a: 'Signature cakes can be ordered for next-day delivery. For bespoke designs or multi-tier wedding cakes, we recommend 48 hours to 2 weeks notice so our pastry artists can source seasonal blooms and confirm details.',
  },
  {
    q: 'Do you offer eggless, sugar-free, or gluten-free cakes?',
    a: 'Yes. All signature cakes offer eggless preparation, and you can combine Eggless, Sugar-Free, Gluten-Free, or Vegan preferences inside our Custom Cake Studio.',
  },
  {
    q: 'How are cakes delivered safely in Chennai?',
    a: 'Every cake travels in a chilled vehicle inside our signature keepsake box so buttercream florals and ganache drips arrive crisp and intact.',
  },
  {
    q: 'What is your cancellation or reschedule policy?',
    a: 'Signature orders can be modified or cancelled within 2 hours of confirmation. For custom tiered pieces already in preparation, contact our WhatsApp studio and we will help reschedule whenever possible.',
  },
  {
    q: 'Can I share a Pinterest moodboard or color swatch?',
    a: 'Absolutely—upload your inspiration image directly in Step 5 of the Custom Cake Studio, or message our team on WhatsApp with your order number.',
  },
]

const topics = [
  { label: 'Track an order', to: '/orders' },
  { label: 'Custom cake studio', to: '/custom-cake' },
  { label: 'Signature cake menu', to: '/products' },
  { label: 'Your bag', to: '/cart' },
  { label: 'Leave feedback', to: '/feedback' },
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
      <section className="border-b border-line bg-linen/60">
        <div className="container-site py-12 text-center sm:py-14">
          <p className="section-kicker">Concierge &amp; FAQs</p>
          <h1 className="mt-2 font-serif text-[38px] leading-[1.08] tracking-[-0.02em] text-ink sm:text-[48px]">
            How can we help?
          </h1>
          <p className="mt-3 text-[15px] text-cocoa">
            Find answers on custom timelines, dietary options, or connect directly with our Anna Nagar studio.
          </p>
          {orderId && (
            <p className="mt-3 inline-flex rounded-full bg-white px-4 py-1 text-[13px] font-medium text-ink shadow-soft">
              Order context: {orderId}
            </p>
          )}
          <div className="mx-auto mt-7 max-w-[580px]">
            <div className="relative">
              <label htmlFor="help-search" className="sr-only">Search help topics</label>
              <input
                id="help-search"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search questions (e.g. eggless, delivery, wedding, refund)..."
                className="h-[52px] w-full rounded-full border border-line2 bg-white pl-6 pr-12 text-[14px] text-ink placeholder:text-soft outline-none shadow-soft focus:border-rose"
              />
              <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-cocoa">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" strokeLinecap="round" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="container-site py-10 sm:py-14">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {supportCards.map((c) => {
            const className =
              'group flex flex-col justify-between rounded-[20px] border border-line bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card'
            const content = (
              <>
                <div>
                  <h2 className="font-serif text-[22px] text-ink">{c.title}</h2>
                  <p className="mt-2 text-[13px] leading-[1.7] text-cocoa">{c.text}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-rose transition-all group-hover:gap-3">
                  {c.action} <span aria-hidden="true">→</span>
                </span>
              </>
            )
            return c.internal ? (
              <Link key={c.title} to={c.href} className={className}>
                {content}
              </Link>
            ) : (
              <a
                key={c.title}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                className={className}
              >
                {content}
              </a>
            )
          })}
        </div>

        <div className="mt-10 grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_380px]">
          <div className="rounded-[22px] border border-line bg-white p-6 shadow-soft sm:p-8">
            <h2 className="font-serif text-[28px] text-ink">Frequently Asked Questions</h2>
            <div className="mt-5 divide-y divide-line">
              {filteredFaqs.length === 0 ? (
                <p className="py-8 text-[14px] text-cocoa">
                  No answers matched “{search}”. Message our WhatsApp studio and we will reply right away.
                </p>
              ) : (
                filteredFaqs.map((faq) => {
                  const realIndex = faqs.indexOf(faq)
                  const open = openIndex === realIndex
                  return (
                    <div key={faq.q} className="py-1">
                      <button
                        type="button"
                        onClick={() => setOpenIndex(open ? -1 : realIndex)}
                        className="flex w-full items-center justify-between gap-4 py-4 text-left"
                        aria-expanded={open}
                      >
                        <span className="text-[15px] font-semibold text-ink">{faq.q}</span>
                        <span className={`shrink-0 text-[20px] leading-none text-cocoa transition-transform ${open ? 'rotate-45 text-rose' : ''}`}>
                          +
                        </span>
                      </button>
                      {open && <p className="pb-5 pr-6 text-[14px] leading-[1.8] text-cocoa">{faq.a}</p>}
                    </div>
                  )
                })
              )}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[20px] border border-line bg-white p-6 shadow-soft">
              <h2 className="font-serif text-[22px] text-ink">Quick Links</h2>
              <nav className="mt-4 divide-y divide-line" aria-label="Help topics">
                {topics.map((t) => (
                  <Link
                    key={t.label}
                    to={t.to}
                    className="flex items-center justify-between gap-4 py-3 text-[14px] font-medium text-ink transition-colors hover:text-rose"
                  >
                    <span>{t.label}</span>
                    <span className="text-soft" aria-hidden="true">›</span>
                  </Link>
                ))}
              </nav>
            </div>

            <div className="rounded-[20px] border border-rose/20 bg-blush/70 p-6">
              <h2 className="font-serif text-[22px] text-ink">Delivered Damaged?</h2>
              <p className="mt-2.5 text-[14px] leading-[1.75] text-cocoa">
                Share a photo within 2 hours of delivery and our team will replace or make it right immediately.
              </p>
              <a
                href={`mailto:hello@sugarloom.com?subject=${encodeURIComponent(`Order Issue${orderId ? ` - ${orderId}` : ''}`)}`}
                className="btn-secondary mt-5 !px-5 !py-2.5 !text-[13px]"
              >
                Report an Issue
              </a>
            </div>
          </aside>
        </div>
      </div>
    </ShopLayout>
  )
}
