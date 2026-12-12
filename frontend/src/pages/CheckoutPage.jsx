import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ShopLayout from '../components/layout/ShopLayout'
import { useStore } from '../context/StoreContext'
import { formatINR } from '../utils/format'

export default function CheckoutPage() {
  const { state, cartSubtotal, cartDelivery, cartGst, cartTotal, placeOrder, notify } = useStore()
  const navigate = useNavigate()
  const items = state.cart
  const [form, setForm] = useState({
    name: state.user?.name || '',
    phone: '+91 ',
    line1: '',
    city: 'Chennai',
    pincode: '',
    deliveryDate: '',
    payment: 'UPI',
    note: '',
  })
  const [error, setError] = useState('')

  const onChange = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const onSubmit = (e) => {
    e.preventDefault()
    if (items.length === 0) return setError('Your bag is empty.')
    const badCustom = items.find(
      (i) =>
        i.kind === 'custom' &&
        (!i.details?.deliveryDate ||
          !i.details?.timeSlot ||
          !i.details?.recipient ||
          !i.details?.contact ||
          !i.details?.message),
    )
    if (badCustom) {
      return setError(
        'A bespoke cake is missing required details. Please update it from the Custom Studio.',
      )
    }
    if (!form.name.trim() || !form.phone.trim() || !form.line1.trim() || !form.pincode.trim() || !form.deliveryDate) {
      return setError('Please fill in full name, phone number, delivery address, pincode, and delivery date.')
    }
    const order = placeOrder({
      customer: { name: form.name.trim(), phone: form.phone.trim() },
      address: {
        line1: form.line1.trim(),
        city: form.city.trim(),
        state: 'Tamil Nadu',
        pincode: form.pincode.trim(),
        country: 'India',
      },
      payment: form.payment,
      deliveryDate: form.deliveryDate,
      note: form.note.trim(),
    })
    setError('')
    notify(`Order ${order.id} placed`)
    navigate('/orders', { state: { placedOrderId: order.id } })
  }

  if (items.length === 0) {
    return (
      <ShopLayout>
        <div className="container-site max-w-[820px] py-20 text-center">
          <p className="section-kicker">Checkout</p>
          <h1 className="mt-2 font-serif text-[40px] text-ink">Your bag is empty</h1>
          <p className="mt-3 text-[15px] text-cocoa">Add a signature cake or design a bespoke one before checking out.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/products" className="btn-primary">Browse Signature Cakes</Link>
            <Link to="/custom-cake" className="btn-secondary">Open Custom Studio</Link>
          </div>
        </div>
      </ShopLayout>
    )
  }

  return (
    <ShopLayout>
      <section className="border-b border-line bg-linen/60">
        <div className="container-site py-10 sm:py-12">
          <p className="section-kicker">Checkout</p>
          <h1 className="mt-2 font-serif text-[38px] leading-[1.08] tracking-[-0.02em] text-ink sm:text-[46px]">
            Delivery &amp; Confirmation
          </h1>
          <p className="mt-3 text-[15px] text-cocoa">
            Preview storefront checkout — creates a local order record without processing real payment.
          </p>
        </div>
      </section>

      <div className="container-site py-10 sm:py-12">
        <div className="grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_380px]">
          <form onSubmit={onSubmit} className="space-y-5 rounded-[22px] border border-line bg-white p-6 shadow-soft sm:p-8">
            <h2 className="font-serif text-[26px] text-ink">Recipient &amp; Address</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" required>
                <input className="input-field" value={form.name} onChange={(e) => onChange('name', e.target.value)} placeholder="Your name" />
              </Field>
              <Field label="Phone / WhatsApp" required>
                <input className="input-field" value={form.phone} onChange={(e) => onChange('phone', e.target.value)} placeholder="+91 98765 43210" />
              </Field>
            </div>
            <Field label="Delivery address" required>
              <input className="input-field" value={form.line1} onChange={(e) => onChange('line1', e.target.value)} placeholder="House no, street, landmark" />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="City" required>
                <input className="input-field" value={form.city} onChange={(e) => onChange('city', e.target.value)} />
              </Field>
              <Field label="Pincode" required>
                <input className="input-field" value={form.pincode} onChange={(e) => onChange('pincode', e.target.value)} placeholder="600102" />
              </Field>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Preferred delivery date" required>
                <input type="date" className="input-field" value={form.deliveryDate} onChange={(e) => onChange('deliveryDate', e.target.value)} />
              </Field>
              <Field label="Payment preference">
                <select className="input-field" value={form.payment} onChange={(e) => onChange('payment', e.target.value)}>
                  <option>UPI</option>
                  <option>Card</option>
                  <option>Cash on delivery</option>
                </select>
              </Field>
            </div>
            <Field label="Chef or courier note (optional)">
              <textarea
                className="input-field min-h-[96px] resize-y"
                value={form.note}
                onChange={(e) => onChange('note', e.target.value)}
                placeholder="Gate code, floral color note, or gift card message..."
              />
            </Field>
            {error && (
              <p className="rounded-[12px] border border-[#EBCACA] bg-[#FFF8F8] px-4 py-3 text-[13px] text-[#A13B3B]">
                {error}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button type="submit" className="btn-rose">Confirm Order</button>
              <Link to="/cart" className="btn-secondary">Back to Bag</Link>
            </div>
          </form>

          <aside className="rounded-[22px] border border-line bg-white p-6 shadow-card xl:sticky xl:top-[96px]">
            <h2 className="font-serif text-[26px] text-ink">Order Summary</h2>
            <div className="mt-5 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex items-start justify-between gap-4 text-[14px]">
                  <div>
                    <p className="font-medium text-ink">{item.name}</p>
                    <p className="text-[12px] text-muted">Qty {item.qty}</p>
                  </div>
                  <p className="font-medium text-ink tabular-nums">{formatINR(item.price * item.qty)}</p>
                </div>
              ))}
            </div>
            <div className="my-5 border-t border-line" />
            <div className="space-y-2.5 text-[14px]">
              <Row label="Subtotal" value={formatINR(cartSubtotal)} />
              <Row
                label="Chilled Delivery"
                value={cartDelivery === 0 ? 'Complimentary' : formatINR(cartDelivery)}
                valueClass={cartDelivery === 0 ? 'text-success font-medium' : 'text-ink'}
              />
              <Row label="GST (5%)" value={formatINR(cartGst)} />
            </div>
            <div className="my-4 border-t border-line" />
            <div className="flex items-baseline justify-between">
              <span className="text-[15px] font-semibold text-ink">Total</span>
              <span className="font-serif text-[28px] leading-none text-ink tabular-nums">
                {formatINR(cartTotal)}
              </span>
            </div>
          </aside>
        </div>
      </div>
    </ShopLayout>
  )
}

function Field({ label, required, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[13px] font-semibold text-ink">
        {label} {required && <span className="text-rose">*</span>}
      </span>
      {children}
    </label>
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
