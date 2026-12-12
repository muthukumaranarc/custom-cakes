import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ShopLayout from '../components/layout/ShopLayout'
import { useStore } from '../context/StoreContext'
import { formatINR } from '../utils/format'

export default function CheckoutPage() {
  const { state, cartSubtotal, cartDiscount, cartDelivery, cartGst, cartTotal, placeOrder, notify } = useStore()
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
    if (items.length === 0) return setError('Your cart is empty.')
    const badCustom = items.find((i) => i.kind === 'custom' && (!i.details?.deliveryDate || !i.details?.timeSlot || !i.details?.recipient || !i.details?.contact || !i.details?.message))
    if (badCustom) return setError('A custom cake is missing required details (recipient/message/contact/delivery date/time slot). Please rebuild it from the Custom Cake page.')
    if (!form.name.trim() || !form.phone.trim() || !form.line1.trim() || !form.pincode.trim() || !form.deliveryDate) {
      return setError('Please fill in name, phone, address, pincode, and delivery date.')
    }
    const order = placeOrder({
      customer: { name: form.name.trim(), phone: form.phone.trim() },
      address: { line1: form.line1.trim(), city: form.city.trim(), state: 'Tamil Nadu', pincode: form.pincode.trim(), country: 'India' },
      payment: form.payment,
      deliveryDate: form.deliveryDate,
      note: form.note.trim(),
    })
    setError('')
    notify(`Order ${order.id} placed (demo)`)
    navigate('/orders', { state: { placedOrderId: order.id } })
  }

  if (items.length === 0) {
    return (
      <ShopLayout>
        <div className="mx-auto max-w-[900px] px-5 py-16 sm:px-8 text-center">
          <h1 className="font-serif text-[40px] text-ink">Checkout</h1>
          <p className="mt-4 text-[15px] text-muted">Your cart is empty. Add a cake before checking out.</p>
          <Link to="/products" className="btn-primary mt-7 inline-flex">Browse products</Link>
        </div>
      </ShopLayout>
    )
  }

  return (
    <ShopLayout>
      <div className="border-b border-line bg-white">
        <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-10">
          <h1 className="font-serif text-[40px] leading-none text-ink">Checkout</h1>
          <p className="mt-3 text-[15px] text-muted">Demo checkout — confirms a local sample order (no real payment/backend).</p>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-10">
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_380px] items-start">
          <form onSubmit={onSubmit} className="rounded-[10px] border border-line bg-white p-6 sm:p-8 space-y-5">
            <h2 className="font-serif text-[28px] text-ink">Delivery details</h2>
            <Field label="Full name" required>
              <input className="input-field" value={form.name} onChange={(e) => onChange('name', e.target.value)} placeholder="Your name" />
            </Field>
            <Field label="Phone number" required>
              <input className="input-field" value={form.phone} onChange={(e) => onChange('phone', e.target.value)} placeholder="+91 98765 43210" />
            </Field>
            <Field label="Delivery address" required>
              <input className="input-field" value={form.line1} onChange={(e) => onChange('line1', e.target.value)} placeholder="House no, street, area" />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="City" required>
                <input className="input-field" value={form.city} onChange={(e) => onChange('city', e.target.value)} />
              </Field>
              <Field label="Pincode" required>
                <input className="input-field" value={form.pincode} onChange={(e) => onChange('pincode', e.target.value)} placeholder="600001" />
              </Field>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Delivery date" required>
                <input type="date" className="input-field" value={form.deliveryDate} onChange={(e) => onChange('deliveryDate', e.target.value)} />
              </Field>
              <Field label="Payment method">
                <select className="input-field" value={form.payment} onChange={(e) => onChange('payment', e.target.value)}>
                  <option>UPI</option>
                  <option>Card</option>
                  <option>Cash on delivery</option>
                </select>
              </Field>
            </div>
            <Field label="Order note (optional)">
              <textarea className="input-field min-h-[100px] resize-y" value={form.note} onChange={(e) => onChange('note', e.target.value)} placeholder="Delivery instructions, message on card, etc." />
            </Field>
            {error && <p className="text-[14px] text-[#C94B4B]">{error}</p>}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button type="submit" className="btn-primary">Place demo order</button>
              <Link to="/cart" className="btn-secondary">Back to cart</Link>
            </div>
            <p className="text-[12px] text-muted">No real payment is processed. This creates a local sample order to demonstrate the workflow.</p>
          </form>

          <aside className="rounded-[10px] border border-line bg-white p-6 xl:sticky xl:top-6">
            <h2 className="font-serif text-[28px] text-ink">Summary</h2>
            <div className="mt-5 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex items-start justify-between gap-4 text-[14px]">
                  <div>
                    <p className="font-medium text-ink">{item.name}</p>
                    <p className="text-muted">Qty {item.qty}</p>
                  </div>
                  <p className="text-ink">{formatINR(item.price * item.qty)}</p>
                </div>
              ))}
            </div>
            <div className="my-4 border-t border-line" />
            <div className="space-y-3 text-[14px]">
              <Row label="Subtotal" value={formatINR(cartSubtotal)} />
              <Row label="Discount" value={cartDiscount ? `-${formatINR(cartDiscount)}` : formatINR(0)} valueClass={cartDiscount ? 'text-success' : 'text-ink'} />
              <Row label="Delivery" value={cartDelivery === 0 ? 'FREE' : formatINR(cartDelivery)} valueClass={cartDelivery === 0 ? 'text-success font-medium' : 'text-ink'} />
              <Row label="GST (5%)" value={formatINR(cartGst)} />
            </div>
            <div className="my-4 border-t border-line" />
            <div className="flex items-center justify-between text-[16px]">
              <span className="font-semibold text-ink">Total</span>
              <span className="font-semibold text-ink">{formatINR(cartTotal)}</span>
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
      <span className="mb-2 block text-[14px] font-medium text-ink">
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
      <span className={valueClass}>{value}</span>
    </div>
  )
}
