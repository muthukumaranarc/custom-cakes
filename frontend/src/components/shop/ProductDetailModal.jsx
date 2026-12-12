import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'
import { formatINR } from '../../utils/format'

export default function ProductDetailModal({ product, onClose }) {
  useEffect(() => {
    if (!product) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [product, onClose])

  if (!product) return null

  return <ModalBody key={product.id} product={product} onClose={onClose} />
}

function ModalBody({ product, onClose }) {
  const { addProductToCart, toggleWishlist, state } = useStore()
  const navigate = useNavigate()

  const [selectedWeight, setSelectedWeight] = useState(
    () => product.weights?.[1] || product.weights?.[0],
  )
  const [dietaryPref, setDietaryPref] = useState(() =>
    product.dietary?.includes('Eggless') ? 'Eggless' : 'Classic',
  )
  const [inscription, setInscription] = useState('')

  const wished = !!state.wishlist[product.id]
  const activePrice = selectedWeight?.price ?? product.price

  const handleAdd = () => {
    addProductToCart(product.id, 1, {
      weight: selectedWeight,
      dietary: dietaryPref,
      inscription,
    })
    onClose()
  }

  const handleCustomizeFurther = () => {
    onClose()
    navigate('/custom-cake', { state: { preset: product.preset, baseName: product.name } })
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/45 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-cake-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-[920px] overflow-y-auto rounded-t-[24px] border border-line bg-ivory shadow-editorial sm:rounded-[24px]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close cake details"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/95 text-[15px] text-ink shadow-soft transition-colors hover:bg-linen"
        >
          ✕
        </button>

        <div className="grid md:grid-cols-[1fr_1.1fr]">
          <div className="relative bg-linen p-5 sm:p-7">
            <div className="aspect-square overflow-hidden rounded-[18px] border border-line bg-white">
              <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[12px] text-cocoa">
              <span>{product.delivery}</span>
              <span className="font-medium text-ink">
                <span className="mr-1 text-gold">★</span>
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="flex items-center gap-2">
                <span className="section-kicker">{product.category}</span>
                {product.badge && (
                  <span className="rounded-full bg-blush px-2.5 py-0.5 text-[11px] font-semibold text-rose">
                    {product.badge}
                  </span>
                )}
              </div>

              <h2 id="modal-cake-title" className="mt-2 font-serif text-[28px] leading-[1.15] text-ink sm:text-[34px]">
                {product.name}
              </h2>

              <p className="mt-3 text-[14px] leading-[1.7] text-cocoa">{product.tastingNotes}</p>

              <div className="mt-6">
                <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-muted">
                  Select Weight &amp; Servings
                </p>
                <div className="mt-2.5 grid grid-cols-3 gap-2.5">
                  {product.weights.map((w) => {
                    const active = selectedWeight?.label === w.label
                    return (
                      <button
                        key={w.label}
                        type="button"
                        onClick={() => setSelectedWeight(w)}
                        className={`rounded-[12px] border p-3 text-left transition-all ${
                          active
                            ? 'border-rose bg-blush/70 shadow-soft'
                            : 'border-line2 bg-white hover:border-rose/50'
                        }`}
                      >
                        <p className="text-[13px] font-semibold text-ink">{w.label}</p>
                        <p className="mt-0.5 text-[11px] text-muted">{w.serves}</p>
                        <p className="mt-2 text-[13px] font-semibold text-rose tabular-nums">
                          {formatINR(w.price)}
                        </p>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="mt-5">
                <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-muted">
                  Recipe Preference
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {['Eggless', 'Classic', ...product.dietary.filter((d) => d !== 'Eggless')].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setDietaryPref(opt)}
                      className={`rounded-full border px-4 py-1.5 text-[13px] font-medium transition-colors ${
                        dietaryPref === opt
                          ? 'border-ink bg-ink text-ivory'
                          : 'border-line2 bg-white text-cocoa hover:border-ink'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="modal-cake-message" className="block text-[12px] font-semibold tracking-[0.08em] uppercase text-muted">
                  Cake Plaque Inscription (Optional)
                </label>
                <input
                  id="modal-cake-message"
                  type="text"
                  maxLength={50}
                  value={inscription}
                  onChange={(e) => setInscription(e.target.value)}
                  placeholder="e.g. Happy Birthday, Meera!"
                  className="input-field mt-2 !py-3"
                />
              </div>

              <p className="mt-4 text-[12px] leading-[1.6] text-muted">{product.allergens}</p>
            </div>

            <div className="mt-6 border-t border-line pt-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[12px] text-muted">Total price</p>
                  <p className="font-serif text-[28px] leading-none text-ink tabular-nums">
                    {formatINR(activePrice)}
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={wished ? 'Remove from saved' : 'Save cake'}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-line2 bg-white text-[18px] transition-colors hover:border-rose"
                  >
                    <span className={wished ? 'text-rose' : 'text-muted'}>{wished ? '♥' : '♡'}</span>
                  </button>
                  <button type="button" onClick={handleAdd} className="btn-rose !px-6">
                    Add to Bag
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCustomizeFurther}
                className="mt-3 w-full text-center text-[13px] font-medium text-link hover:underline"
              >
                Want custom colors or tiers? Open in Custom Studio →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
