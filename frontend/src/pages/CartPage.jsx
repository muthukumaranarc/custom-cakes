import { Link, useNavigate } from 'react-router-dom'
import ShopLayout from '../components/layout/ShopLayout'
import { useStore } from '../context/StoreContext'
import { formatINR } from '../utils/format'

export default function CartPage() {
  const { state, cartSubtotal, cartDiscount, cartDelivery, cartGst, cartTotal, updateCartQty, removeFromCart, clearCart } = useStore()
  const navigate = useNavigate()
  const items = state.cart

  return (
    <ShopLayout>
      <div className="border-b border-line bg-white">
        <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-10">
          <h1 className="font-serif text-[40px] leading-none text-ink">Your Cart</h1>
          <p className="mt-3 text-[15px] text-muted">Review your cakes before checkout. This is a frontend demo (no real payment).</p>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-10">
        {items.length === 0 ? (
          <div className="rounded-[10px] border border-line bg-paper p-10 text-center">
            <p className="font-serif text-[30px] text-ink">Your cart is empty</p>
            <p className="mt-3 text-[15px] text-muted">Pick a signature cake or build your own custom creation.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link to="/products" className="btn-primary">Browse products</Link>
              <Link to="/custom-cake" className="btn-secondary">Design a custom cake</Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_380px] items-start">
            <section className="space-y-4">
              {items.map((item) => (
                <article key={item.id} className="rounded-[10px] border border-line bg-white p-5 sm:p-6">
                  <div className="flex flex-col gap-5 sm:flex-row">
                    <img src={item.image} alt={item.name} className="h-[120px] w-[120px] rounded-[8px] bg-paper object-cover shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <p className="text-[12px] font-semibold tracking-[0.06em] text-muted uppercase">{item.kind === 'custom' ? 'Custom cake' : 'Product'}</p>
                          <h2 className="mt-1 text-[20px] font-semibold text-ink">{item.name}</h2>
                          <p className="mt-2 text-[14px] text-muted">{item.meta}</p>
                          {item.kind === 'custom' && item.details && (
                            <div className="mt-3 rounded-[8px] bg-paper px-3 py-3 text-[13px] text-muted">
                              <p><span className="font-medium text-ink/80">For:</span> {item.details.recipient || '—'} {item.details.occasion ? `(${item.details.occasion})` : ''}</p>
                              <p className="mt-1"><span className="font-medium text-ink/80">Message:</span> {item.details.message || '—'}</p>
                              <p className="mt-1"><span className="font-medium text-ink/80">Contact:</span> {item.details.contact || 'Missing'}</p>
                              <p className="mt-1"><span className="font-medium text-ink/80">Delivery:</span> {item.details.deliveryMode || 'Delivery'}{item.details.timeSlot ? `, ${item.details.timeSlot}` : ''}</p>
                              <p className="mt-1"><span className="font-medium text-ink/80">Delivery date:</span> {item.details.deliveryDate || 'Not selected'}</p>
                              {(!item.details.contact || !item.details.deliveryDate || !item.details.timeSlot || !item.details.recipient || !item.details.message) && (
                                <p className="mt-2 text-[#B85C4A]">Missing required custom-cake details. Please remove and rebuild this cake.</p>
                              )}
                            </div>
                          )}
                        </div>
                        <p className="text-[20px] font-semibold text-ink">{formatINR(item.price * item.qty)}</p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-4">
                        <label className="text-[14px] text-muted">
                          Qty
                          <select
                            value={item.qty}
                            onChange={(e) => updateCartQty(item.id, Number(e.target.value))}
                            className="ml-2 h-9 rounded-[6px] border border-line2 bg-white px-3 text-[14px] text-ink outline-none focus:border-rose"
                          >
                            {[1,2,3,4,5,6,7,8,9,10].map((n) => <option key={n} value={n}>{n}</option>)}
                          </select>
                        </label>
                        <button onClick={() => removeFromCart(item.id)} className="text-[14px] text-link hover:underline">Remove</button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <Link to="/products" className="text-[14px] font-medium text-link hover:underline">← Continue shopping</Link>
                <button onClick={clearCart} className="text-[14px] text-muted hover:text-ink">Clear cart</button>
              </div>
            </section>

            <aside className="rounded-[10px] border border-line bg-white p-6 xl:sticky xl:top-6">
              <h2 className="font-serif text-[28px] text-ink">Order summary</h2>
              <div className="mt-5 space-y-3 text-[14px]">
                <Row label={`Subtotal (${items.reduce((s, i) => s + i.qty, 0)} items)`} value={formatINR(cartSubtotal)} />
                <Row label="Discount" value={cartDiscount ? `-${formatINR(cartDiscount)}` : formatINR(0)} valueClass={cartDiscount ? 'text-success' : 'text-ink'} />
                <Row label="Delivery" value={cartDelivery === 0 ? 'FREE' : formatINR(cartDelivery)} valueClass={cartDelivery === 0 ? 'text-success font-medium' : 'text-ink'} />
                <Row label="Estimated GST (5%)" value={formatINR(cartGst)} />
              </div>
              <div className="my-4 border-t border-line" />
              <div className="flex items-center justify-between text-[16px]">
                <span className="font-semibold text-ink">Total</span>
                <span className="font-semibold text-ink">{formatINR(cartTotal)}</span>
              </div>
              <p className="mt-3 text-[12px] leading-[1.7] text-muted">
                Demo checkout only. No real payment is collected. Final quote may vary for custom designs.
              </p>
              <button onClick={() => navigate('/checkout')} className="btn-primary w-full mt-5">Proceed to checkout</button>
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
      <span className={valueClass}>{value}</span>
    </div>
  )
}
