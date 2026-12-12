import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ShopLayout from '../components/layout/ShopLayout'
import { useStore } from '../context/StoreContext'

const categories = ['Cake quality', 'Delivery', 'Design & customization', 'Packaging', 'Website experience', 'Other']
const recent = [
  { stars: 5, name: 'Aanya R.', text: '"The cake was stunning and balanced in sweetness."' },
  { stars: 5, name: 'Daniel M.', text: '"Spot-on custom design, arrived chilled right on time."' },
]

function StarPicker({ value, onChange }) {
  const [hover, setHover] = useState(0)
  const labels = ['', 'Poor', 'Fair', 'Okay', 'Great', 'Excellent']
  const active = hover || value
  return (
    <div>
      <p className="mb-3 text-[13px] font-semibold text-ink">Overall rating <span className="text-rose">*</span></p>
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1" role="radiogroup" aria-label="Overall rating">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onMouseEnter={() => setHover(n)}
              onMouseLeave={() => setHover(0)}
              onClick={() => onChange(n)}
              className="p-1 text-[28px] leading-none transition-transform hover:scale-110"
              aria-label={`${n} star${n > 1 ? 's' : ''}`}
              aria-pressed={value === n}
            >
              <span className={n <= active ? 'text-gold' : 'text-line2'}>★</span>
            </button>
          ))}
        </div>
        <span className="text-[13px] text-cocoa">{value ? `${value} / 5 · ${labels[value]}` : 'Select a rating'}</span>
      </div>
    </div>
  )
}

export default function FeedbackPage() {
  const { state, submitFeedback } = useStore()
  const [searchParams] = useSearchParams()
  const prefillOrder = searchParams.get('order')
  const [rating, setRating] = useState(5)
  const [order, setOrder] = useState('')
  const [selectedCats, setSelectedCats] = useState(['Cake quality'])
  const [message, setMessage] = useState('')
  const [recommend, setRecommend] = useState('yes')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const first = state.orders[0]
    const initial = prefillOrder || (first ? `Order #${first.id} - ${first.items[0]?.name || 'Order'}` : 'Other / Not about an order')
    setOrder(initial)
  }, [prefillOrder, state.orders])

  const toggleCat = (c) => setSelectedCats((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]))

  const onSubmit = (e) => {
    e.preventDefault()
    if (!rating) return setError('Please select a rating.')
    if (!message.trim()) return setError('Please share a few words about your experience.')
    setError('')
    submitFeedback({ rating, order, categories: selectedCats, message: message.trim(), recommend })
    setSubmitted(true)
  }

  return (
    <ShopLayout>
      <section className="border-b border-line bg-linen/60">
        <div className="container-site py-10 sm:py-12">
          <p className="section-kicker">Client Notes</p>
          <h1 className="mt-2 font-serif text-[38px] leading-[1.08] tracking-[-0.02em] text-ink sm:text-[46px]">
            Share Your Experience
          </h1>
          <p className="mt-3 text-[15px] text-cocoa">
            Your thoughts help our pastry kitchen refine every recipe and delivery.
          </p>
        </div>
      </section>

      <div className="container-site py-10 sm:py-12">
        <div className="grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_380px]">
          <div className="rounded-[22px] border border-line bg-white p-6 shadow-soft sm:p-8">
            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-successBg text-[22px] text-success">✓</div>
                <h2 className="mt-5 font-serif text-[32px] text-ink">Thank you for sharing!</h2>
                <p className="mx-auto mt-3 max-w-[460px] text-[15px] leading-[1.8] text-cocoa">
                  We appreciate you taking a moment to write to us.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false)
                    setMessage('')
                    setRating(5)
                    setSelectedCats(['Cake quality'])
                    setRecommend('yes')
                  }}
                  className="btn-primary mt-8"
                >
                  Send another note
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit}>
                <h2 className="font-serif text-[28px] text-ink">How was your cake?</h2>
                <div className="mt-7 space-y-7">
                  <StarPicker value={rating} onChange={setRating} />

                  <div>
                    <label htmlFor="order-select" className="mb-2 block text-[13px] font-semibold text-ink">
                      Related order (optional)
                    </label>
                    <div className="relative">
                      <select
                        id="order-select"
                        value={order}
                        onChange={(e) => setOrder(e.target.value)}
                        className="input-field"
                      >
                        {state.orders.map((o) => (
                          <option key={o.id} value={`Order #${o.id} - ${o.items[0]?.name || 'Order'}`}>
                            Order #{o.id} - {o.items[0]?.name || 'Order'}
                          </option>
                        ))}
                        <option>Other / Not about an order</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <p className="mb-3 text-[13px] font-semibold text-ink">What stood out?</p>
                    <div className="flex flex-wrap gap-2.5">
                      {categories.map((c) => {
                        const active = selectedCats.includes(c)
                        return (
                          <button
                            key={c}
                            type="button"
                            onClick={() => toggleCat(c)}
                            className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${
                              active ? 'border-rose bg-blush text-ink' : 'border-line2 bg-white text-cocoa hover:border-rose/50'
                            }`}
                          >
                            {c}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="feedback-message" className="mb-2 block text-[13px] font-semibold text-ink">
                      Your message <span className="text-rose">*</span>
                    </label>
                    <textarea
                      id="feedback-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about the flavor, presentation, or delivery..."
                      className="input-field min-h-[130px] resize-y"
                    />
                    <p className="mt-2 text-[12px] text-soft tabular-nums">{message.trim().length} characters</p>
                  </div>

                  <div>
                    <p className="mb-3 text-[13px] font-semibold text-ink">Would you recommend Sugarloom?</p>
                    <div className="flex flex-wrap gap-x-6 gap-y-3">
                      {[
                        { value: 'yes', label: 'Yes, definitely' },
                        { value: 'maybe', label: 'Maybe' },
                        { value: 'no', label: 'Not this time' },
                      ].map((opt) => (
                        <label key={opt.value} className="flex cursor-pointer items-center gap-2.5 text-[14px] text-ink">
                          <input
                            type="radio"
                            name="recommend"
                            value={opt.value}
                            checked={recommend === opt.value}
                            onChange={(e) => setRecommend(e.target.value)}
                            className="h-4 w-4 accent-rose"
                          />
                          {opt.label}
                        </label>
                      ))}
                    </div>
                  </div>

                  {error && <p className="text-[13px] text-[#A13B3B]" role="alert">{error}</p>}

                  <div className="border-t border-line pt-6">
                    <button type="submit" className="btn-rose">Submit Feedback</button>
                  </div>
                </div>
              </form>
            )}
          </div>

          <aside className="space-y-6">
            <div className="rounded-[20px] border border-line bg-white p-7 shadow-soft">
              <h2 className="font-serif text-[24px] text-ink">Direct Concierge</h2>
              <p className="mt-2 text-[14px] leading-[1.75] text-cocoa">
                Need immediate help with an upcoming celebration or custom order?
              </p>
              <div className="mt-5 space-y-3 text-[14px]">
                <p>
                  <span className="font-semibold text-ink">Email:</span>{' '}
                  <a href="mailto:hello@sugarloom.com" className="text-link hover:underline">hello@sugarloom.com</a>
                </p>
                <p>
                  <span className="font-semibold text-ink">WhatsApp:</span>{' '}
                  <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="text-link hover:underline">+91 98765 43210</a>
                </p>
              </div>
            </div>

            <div className="rounded-[20px] border border-line bg-white p-7 shadow-soft">
              <h2 className="font-serif text-[22px] text-ink">Recent Notes</h2>
              <div className="mt-5 space-y-5">
                {recent.map((r, i) => (
                  <div key={r.name} className={i === 0 ? 'border-b border-line pb-5' : ''}>
                    <p className="text-[14px] text-ink">
                      <span className="mr-2 text-gold">{'★'.repeat(r.stars)}</span>
                      <span className="font-semibold">{r.name}</span>
                    </p>
                    <p className="mt-2 text-[14px] leading-[1.7] text-cocoa">{r.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </ShopLayout>
  )
}
