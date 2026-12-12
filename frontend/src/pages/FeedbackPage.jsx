import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ShopLayout from '../components/layout/ShopLayout'
import { useStore } from '../context/StoreContext'

const categories = ['Cake quality', 'Delivery', 'Design & customization', 'Packaging', 'Website experience', 'Other']
const recent = [
  { stars: 5, name: 'Aanya R.', text: '"The cake was stunning and delicious!"' },
  { stars: 5, name: 'Daniel M.', text: '"Perfect custom design, right on time."' },
]

function StarPicker({ value, onChange }) {
  const [hover, setHover] = useState(0)
  const labels = ['', 'Poor', 'Fair', 'Okay', 'Great', 'Excellent']
  const active = hover || value
  return (
    <div>
      <p className="text-[14px] font-medium text-ink mb-3">Overall rating <span className="text-rose">*</span></p>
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
              <span className={n <= active ? 'text-gold' : 'text-[#D9D9D4]'}>★</span>
            </button>
          ))}
        </div>
        <span className="text-[14px] text-muted">{value ? `${value} / 5 - ${labels[value]}` : 'Select a rating'}</span>
      </div>
    </div>
  )
}

export default function FeedbackPage() {
  const { state, submitFeedback } = useStore()
  const [searchParams] = useSearchParams()
  const prefillOrder = searchParams.get('order')
  const [rating, setRating] = useState(4)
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
      <div className="border-b border-line bg-white">
        <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-10">
          <h1 className="font-serif text-[40px] leading-none text-ink">Feedback</h1>
          <p className="mt-3 text-[15px] text-muted">
            We would love to hear about your experience. Your feedback helps us bake better.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-10">
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_420px] items-start">
          <div className="rounded-[10px] border border-line bg-white p-6 sm:p-8">
            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-successBg text-success text-[24px]">✓</div>
                <h2 className="mt-5 font-serif text-[32px] text-ink">Thank you for your feedback!</h2>
                <p className="mt-3 text-[15px] leading-[1.8] text-muted max-w-[480px] mx-auto">
                  Your response was saved locally in this demo. When the backend is connected, this will be sent to the Sugarloom team.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setMessage(''); setRating(4); setSelectedCats(['Cake quality']); setRecommend('yes'); }}
                  className="btn-primary mt-8"
                >
                  Send another response
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit}>
                <h2 className="font-serif text-[30px] text-ink">Share your feedback</h2>
                <p className="mt-2 text-[15px] text-muted">How was your experience with Sugarloom?</p>

                <div className="mt-8 space-y-7">
                  <StarPicker value={rating} onChange={setRating} />

                  <div>
                    <label htmlFor="order-select" className="block text-[14px] font-medium text-ink mb-2">Select order (optional)</label>
                    <div className="relative">
                      <select
                        id="order-select"
                        value={order}
                        onChange={(e) => setOrder(e.target.value)}
                        className="input-field appearance-none pr-10"
                      >
                        {state.orders.map((o) => (
                          <option key={o.id} value={`Order #${o.id} - ${o.items[0]?.name || 'Order'}`}>
                            Order #{o.id} - {o.items[0]?.name || 'Order'}
                          </option>
                        ))}
                        <option>Other / Not about an order</option>
                      </select>
                      <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">▾</span>
                    </div>
                  </div>

                  <div>
                    <p className="text-[14px] font-medium text-ink mb-3">What is your feedback about?</p>
                    <div className="flex flex-wrap gap-3">
                      {categories.map((c) => {
                        const active = selectedCats.includes(c)
                        return (
                          <button
                            key={c}
                            type="button"
                            onClick={() => toggleCat(c)}
                            className={`rounded-full border px-4 py-2.5 text-[14px] transition-colors ${
                              active ? 'border-rose bg-blush text-ink font-medium' : 'border-line2 bg-white text-muted hover:border-rose/40 hover:text-ink'
                            }`}
                          >
                            {c}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="feedback-message" className="block text-[14px] font-medium text-ink mb-2">
                      Your feedback <span className="text-rose">*</span>
                    </label>
                    <textarea
                      id="feedback-message"
                      rows={6}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us what you loved and what we can improve..."
                      className="input-field resize-y min-h-[140px]"
                    />
                    <p className="mt-2 text-[12px] text-soft">{message.trim().length} characters</p>
                  </div>

                  <div>
                    <p className="text-[14px] font-medium text-ink mb-3">Would you recommend Sugarloom to a friend?</p>
                    <div className="flex flex-wrap gap-x-6 gap-y-3">
                      {[
                        { value: 'yes', label: 'Yes, definitely' },
                        { value: 'maybe', label: 'Maybe' },
                        { value: 'no', label: 'Not really' },
                      ].map((opt) => (
                        <label key={opt.value} className="flex items-center gap-3 text-[14px] text-ink/85 cursor-pointer">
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

                  {error && <p className="text-[14px] text-[#C94B4B]" role="alert">{error}</p>}

                  <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <button type="submit" className="btn-primary">Submit feedback</button>
                    <p className="text-[13px] text-soft max-w-[360px]">
                      Demo only: feedback is saved locally in your browser (no backend yet).
                    </p>
                  </div>
                </div>
              </form>
            )}
          </div>

          <aside className="space-y-6">
            <div className="rounded-[10px] border border-line bg-white p-7">
              <h2 className="font-serif text-[26px] text-ink">Need quick help?</h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-muted">
                Our team is happy to assist with orders, custom requests, or concerns.
              </p>
              <div className="mt-6 space-y-4 text-[14px]">
                <p><span className="font-medium text-ink">Email:</span> <a href="mailto:hello@sugarloom.com" className="text-link hover:underline">hello@sugarloom.com</a></p>
                <p><span className="font-medium text-ink">WhatsApp:</span> <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="text-link hover:underline">+91 98765 43210</a></p>
              </div>
            </div>

            <div className="rounded-[10px] border border-line bg-white p-7">
              <h2 className="font-serif text-[22px] text-ink">Recent customer feedback</h2>
              <div className="mt-5 space-y-5">
                {recent.map((r, i) => (
                  <div key={r.name} className={i === 0 ? 'pb-5 border-b border-line' : ''}>
                    <p className="text-[14px] text-ink">
                      <span className="text-gold mr-2">{'★'.repeat(r.stars)}</span>
                      <span className="font-medium">{r.name}</span>
                    </p>
                    <p className="mt-2 text-[14px] leading-[1.7] text-muted">{r.text}</p>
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
