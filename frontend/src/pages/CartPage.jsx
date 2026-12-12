import { Link, useNavigate } from 'react-router-dom'
import ShopLayout from '../components/layout/ShopLayout'
import { useStore } from '../context/StoreContext'
import { formatINR } from '../utils/format'

export default function CartPage() {
  const {
    state,
    cartSubtotal,
    cartDelivery,
    cartGst,
    cartTotal,
    updateCartQty,
    removeFromCart,
    clearCart,
  } = useStore()
  const navigate = useNavigate()
  const items = state.cart

  return (
    <ShopLayout>
      <section className="border-b border-line bg-linen/60">
        <div className="container-site py-10 sm:py-12">
          <p className="section-kicker">Your Bag</p>
          <h1 className="mt-2 font-serif text-[38px] leading-[1.08] tracking-[-0.02em] text-ink sm:text-[46px]">
            Review your order
          </h1>
          <p className="mt-3 text-[15px] text-cocoa">
            Complimentary chilled delivery across Chennai on orders ₹1,500 and above.
          </p>
        </div>
      </section>

      <div className="container-site py-10 sm:py-12">
        {items.length === 0 ? (
          <div className="rounded-[22px] border border-line bg-white p-12 text-center shadow-soft">
            <p className="font-serif text-[30px] text-ink">Your bag is currently empty</p>
            <p className="mt-3 text-[15px] text-cocoa">
              Explore our seasonal signature menu or compose a bespoke cake in our studio.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/products" className="btn-primary">Browse Signature Cakes</Link>
              <Link to="/custom-cake" className="btn-secondary">Open Custom Studio</Link>
            </div>
          </div>
        ) : (
          <div className="grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_380px]">
            <section className="space-y-4">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="rounded-[20px] border border-line bg-white p-5 shadow-soft sm:p-6"
                >
                  <div className="flex flex-col gap-5 sm:flex-row">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-[116px] w-[116px] shrink-0 rounded-[14px] border border-line bg-linen object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <p className="section-kicker">
                            {item.kind === 'custom' ? 'Bespoke Studio' : 'Signature Cake'}
                          </p>
                          <h2 className="mt-1 font-serif text-[22px] leading-snug text-ink">{item.name}</h2>
                          <p className="mt-1.5 text-[13px] text-cocoa">{item.meta}</p>

                          {item.kind === 'custom' && item.details && (
                            <div className="mt-3 rounded-[12px] border border-line bg-ivory/80 px-4 py-3 text-[13px] text-cocoa">
                              <p>
                                <span className="font-semibold text-ink">For:</span>{' '}
                                {item.details.recipient || '—'}{' '}
                                {item.details.occasion ? `(${item.details.occasion})` : ''}
                              </p>
                              <p className="mt-1">
                                <span className="font-semibold text-ink">Inscription:</span>{' '}
                                {item.details.message || '—'}
                              </p>
                              <p className="mt-1">
                                <span className="font-semibold text-ink">Delivery:</span>{' '}
                                {item.details.deliveryMode || 'Delivery'}
                                {item.details.deliveryDate ? ` · ${item.details.deliveryDate}` : ''}
                                {item.details.timeSlot ? ` · ${item.details.timeSlot}` : ''}
                              </p>
                              <p className="mt-1">
                                <span className="font-semibold text-ink">Contact:</span>{' '}
                                {item.details.contact || 'Missing'}
                              </p>
                            </div>
                          )}
                        </div>

                        <p className="font-serif text-[22px] text-ink tabular-nums">
                          {formatINR(item.price * item.qty)}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-5">
                        <div className="inline-flex items-center rounded-full border border-line2 bg-ivory px-2 py-1">
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, item.qty - 1)}
                            aria-label="Decrease quantity"
                            className="flex h-7 w-7 items-center justify-center rounded-full text-[15px] text-ink transition-colors hover:bg-white"
                          >
                            −
                          </button>
                          <span className="w-8 text-center text-[13px] font-semibold text-ink tabular-nums">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, item.qty + 1)}
                            aria-label="Increase quantity"
                            className="flex h-7 w-7 items-center justify-center rounded-full text-[15px] text-ink transition-colors hover:bg-white"
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="text-[13px] font-medium text-link hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <Link to="/products" className="text-[14px] font-semibold text-link hover:underline">
                  ← Continue browsing menu
                </Link>
                <button type="button" onClick={clearCart} className="text-[13px] text-muted hover:text-ink">
                  Clear bag
                </button>
              </div>
            </section>

            <aside className="rounded-[22px] border border-line bg-white p-6 shadow-card xl:sticky xl:top-[96px]">
              <h2 className="font-serif text-[26px] text-ink">Order Summary</h2>
              <div className="mt-5 space-y-3 text-[14px]">
                <Row
                  label={`Items (${items.reduce((s, i) => s + i.qty, 0)})`}
                  value={formatINR(cartSubtotal)}
                />
                <Row
                  label="Chilled Delivery"
                  value={cartDelivery === 0 ? 'Complimentary' : formatINR(cartDelivery)}
                  valueClass={cartDelivery === 0 ? 'text-success font-medium' : 'text-ink'}
                />
                <Row label="GST (5%)" value={formatINR(cartGst)} />
              </div>

              <div className="my-5 border-t border-line" />
              <div className="flex items-baseline justify-between">
                <span className="text-[15px] font-semibold text-ink">Estimated Total</span>
                <span className="font-serif text-[28px] leading-none text-ink tabular-nums">
                  {formatINR(cartTotal)}
                </span>
              </div>

              <p className="mt-3 text-[12px] leading-[1.6] text-muted">
                No payment is charged online in this preview storefront.
              </p>
              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="btn-rose w-full mt-5"
              >
                Proceed to Checkout
              </button>
            </aside>
          </div>
        )}
      </div>
    </ShopLayout>
  )
}

function Row({ label, value, valueClass = 'text-ink' }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-muted">{label}</span>
      <span className={`tabular-nums ${valueClass}`}>{value}</span>
    </div>
  )
}
