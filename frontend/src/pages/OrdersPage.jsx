import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import ShopLayout from '../components/layout/ShopLayout'
import { useStore } from '../context/StoreContext'
import { formatINR } from '../utils/format'
import orderImg from '../assets/images/order-cake.png'
import pastImg from '../assets/images/product-2.png'

const statusSteps = ['Placed', 'Baking', 'Quality check', 'Out for delivery', 'Delivered']

function stepState(index, current) {
  if (index < current) return 'done'
  if (index === current) return 'active'
  return 'todo'
}

export default function OrdersPage() {
  const { state, buyAgain, notify } = useStore()
  const location = useLocation()
  const navigate = useNavigate()
  const [range, setRange] = useState('all')
  const placedOrderId = location.state?.placedOrderId

  const orders = useMemo(() => {
    const now = new Date()
    return state.orders.filter((o) => {
      if (range === 'all') return true
      const d = new Date(o.placedAt)
      const diffDays = (now - d) / (1000 * 60 * 60 * 24)
      if (range === '30') return diffDays <= 30
      if (range === '90') return diffDays <= 90
      if (range === '2026') return d.getFullYear() === 2026
      return true
    })
  }, [state.orders, range])

  const current = orders.find((o) => o.status !== 'delivered') || orders[0]
  const past = orders.filter((o) => o.id !== current?.id)

  const onInvoice = (order) => {
    const win = window.open('', '_blank', 'width=900,height=700')
    if (!win) return notify('Popup blocked. Allow popups to download invoice.', 'error')
    const rows = order.items
      .map(
        (it) =>
          `<tr><td style="padding:10px;border-bottom:1px solid #eee">${it.name}<div style="color:#666;font-size:12px">${it.variant || ''}</div></td><td style="padding:10px;border-bottom:1px solid #eee">${it.qty}</td><td style="padding:10px;border-bottom:1px solid #eee">${formatINR(it.price)}</td></tr>`,
      )
      .join('')
    win.document.write(`<!doctype html><html><head><title>Invoice ${order.id}</title></head><body style="font-family:system-ui,sans-serif;padding:36px;color:#1E1916">
      <h1 style="margin:0;font-family:Georgia,serif">Sugarloom Patisserie</h1>
      <p style="color:#665D56">Order Invoice · ${order.id}</p>
      <p><strong>Placed:</strong> ${order.placedAt}<br/><strong>Customer:</strong> ${order.customer.name}<br/><strong>Payment:</strong> ${order.payment}</p>
      <table style="width:100%;border-collapse:collapse;margin-top:16px"><thead><tr><th align="left">Item</th><th align="left">Qty</th><th align="left">Price</th></tr></thead><tbody>${rows}</tbody></table>
      <div style="margin-top:20px;max-width:320px;margin-left:auto">
        <p>Subtotal: ${formatINR(order.totals.subtotal)}</p>
        <p>Delivery: ${order.totals.delivery === 0 ? 'Complimentary' : formatINR(order.totals.delivery)}</p>
        <p>GST (5%): ${formatINR(order.totals.gst)}</p>
        <h3>Grand total: ${formatINR(order.totals.grandTotal)}</h3>
      </div>
      <script>window.print()</script>
    </body></html>`)
    win.document.close()
  }

  const onHelp = (order) => {
    navigate('/help', { state: { orderId: order.id } })
  }

  return (
    <ShopLayout>
      <section className="border-b border-line bg-linen/60">
        <div className="container-site flex flex-col gap-4 py-10 sm:flex-row sm:items-end sm:justify-between sm:py-12">
          <div>
            <p className="section-kicker">Order Concierge</p>
            <h1 className="mt-2 font-serif text-[38px] leading-[1.08] tracking-[-0.02em] text-ink sm:text-[46px]">
              My Orders
            </h1>
            <p className="mt-3 text-[15px] text-cocoa">
              Follow your cake from our pastry bench to chilled delivery.
            </p>
            {placedOrderId && (
              <p className="mt-3 inline-flex rounded-full bg-successBg px-4 py-1.5 text-[13px] font-medium text-success">
                Order {placedOrderId} confirmed — thank you for celebrating with us!
              </p>
            )}
          </div>

          <div className="relative self-start sm:self-auto">
            <label className="sr-only" htmlFor="order-range">Filter order period</label>
            <select
              id="order-range"
              value={range}
              onChange={(e) => setRange(e.target.value)}
              className="h-10 rounded-full border border-line2 bg-white px-4 text-[13px] font-medium text-ink outline-none focus:border-rose"
            >
              <option value="all">All orders</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 3 months</option>
              <option value="2026">2026</option>
            </select>
          </div>
        </div>
      </section>

      <div className="container-site py-10 sm:py-12">
        {orders.length === 0 ? (
          <div className="rounded-[22px] border border-line bg-white p-12 text-center shadow-soft">
            <p className="font-serif text-[28px] text-ink">No orders in this time range</p>
            <p className="mt-2 text-[14px] text-cocoa">Switch the filter above or explore our latest signature cakes.</p>
            <Link to="/products" className="btn-primary mt-6 inline-flex">
              Browse Signature Cakes
            </Link>
          </div>
        ) : (
          <div className="grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_360px]">
            <div className="space-y-6">
              {current && (
                <OrderCard
                  order={current}
                  active
                  onInvoice={onInvoice}
                  onHelp={onHelp}
                  onBuyAgain={() => {
                    buyAgain(current.id)
                    navigate('/cart')
                  }}
                />
              )}
              {past.map((order) => (
                <OrderCard
                  key={order.id}
                  order={order}
                  onInvoice={onInvoice}
                  onHelp={onHelp}
                  onBuyAgain={() => {
                    buyAgain(order.id)
                    navigate('/cart')
                  }}
                />
              ))}
            </div>

            <aside className="space-y-6 xl:sticky xl:top-[96px]">
              {current && (
                <>
                  <div className="rounded-[22px] border border-line bg-white p-6 shadow-soft">
                    <h2 className="font-serif text-[24px] text-ink">Active Order Total</h2>
                    <p className="mt-1 text-[12px] text-muted">Order {current.id}</p>
                    <div className="mt-5 space-y-2.5 text-[14px]">
                      <Row
                        label={`Items (${current.items.reduce((s, i) => s + i.qty, 0)})`}
                        value={formatINR(current.totals.subtotal)}
                      />
                      <Row
                        label="Chilled Delivery"
                        value={current.totals.delivery === 0 ? 'Complimentary' : formatINR(current.totals.delivery)}
                        valueClass={current.totals.delivery === 0 ? 'text-success font-medium' : 'text-ink'}
                      />
                      <Row label="GST (5%)" value={formatINR(current.totals.gst)} />
                    </div>
                    <div className="my-4 border-t border-line" />
                    <div className="flex items-baseline justify-between">
                      <span className="text-[14px] font-semibold text-ink">Grand Total</span>
                      <span className="font-serif text-[26px] text-ink tabular-nums">
                        {formatINR(current.totals.grandTotal)}
                      </span>
                    </div>
                    <p className="mt-2 text-[12px] text-muted">Payment method: {current.payment}</p>
                    <button
                      type="button"
                      onClick={() => onInvoice(current)}
                      className="btn-secondary w-full mt-5 !py-2.5"
                    >
                      Download Invoice
                    </button>
                  </div>

                  <div className="rounded-[22px] border border-line bg-white p-6 shadow-soft">
                    <h2 className="font-serif text-[22px] text-ink">Delivery Address</h2>
                    <p className="mt-3 text-[14px] font-semibold text-ink">{current.customer.name}</p>
                    <p className="mt-1.5 text-[13px] leading-[1.8] text-cocoa">
                      {current.address.line1}, {current.address.city}
                      <br />
                      {current.address.state} {current.address.pincode}, {current.address.country}
                      <br />
                      Phone: {current.customer.phone}
                    </p>
                  </div>
                </>
              )}
            </aside>
          </div>
        )}
      </div>
    </ShopLayout>
  )
}

function OrderCard({ order, active = false, onInvoice, onHelp, onBuyAgain }) {
  const isDelivered = order.status === 'delivered'
  return (
    <article className="overflow-hidden rounded-[22px] border border-line bg-white shadow-soft">
      <div className="flex flex-col gap-4 border-b border-line bg-ivory/70 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-x-8 gap-y-2">
          <Meta label="Placed" value={formatDate(order.placedAt)} />
          <Meta label="Total" value={formatINR(order.totals.grandTotal)} />
          <Meta label="Recipient" value={order.customer.name} />
        </div>
        <div className="flex items-center gap-4 text-[13px]">
          <span className="font-semibold text-muted tabular-nums">#{order.id}</span>
          <Link className="font-medium text-link hover:underline" to={`/feedback?order=${encodeURIComponent(order.id)}`}>
            Leave feedback
          </Link>
        </div>
      </div>

      <div className="p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="font-serif text-[26px] leading-tight text-ink">
              {isDelivered ? `Delivered on ${formatDate(order.deliveredAt || order.placedAt)}` : order.eta}
            </h2>
            <p className="mt-1.5 text-[14px] text-cocoa">
              {isDelivered
                ? 'Hope it made your celebration unforgettable.'
                : 'Handcrafted fresh and handled in temperature-controlled transit.'}
            </p>
          </div>
          <span
            className={`inline-flex self-start rounded-full px-3.5 py-1.5 text-[12px] font-semibold ${
              isDelivered ? 'bg-successBg text-success' : 'bg-blush text-roseDark'
            }`}
          >
            {isDelivered ? 'Delivered' : 'In Progress'}
          </span>
        </div>

        {active && !isDelivered && (
          <div className="mt-7">
            <div className="h-1.5 w-full rounded-full bg-linen">
              <div
                className="h-1.5 rounded-full bg-rose transition-all"
                style={{ width: `${(order.statusIndex / (statusSteps.length - 1)) * 100}%` }}
              />
            </div>
            <div className="mt-3 grid grid-cols-5 gap-2">
              {statusSteps.map((label, i) => {
                const st = stepState(i, order.statusIndex)
                return (
                  <div key={label} className="text-center">
                    <p
                      className={`text-[11px] sm:text-[12px] leading-snug ${
                        st === 'todo' ? 'text-soft' : 'font-semibold text-ink'
                      }`}
                    >
                      {label}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        <div className="mt-7 space-y-5 border-t border-line pt-6">
          {order.items.map((item, idx) => (
            <div key={idx} className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-4">
                <img
                  src={item.image || (idx === 0 ? orderImg : pastImg)}
                  alt={item.name}
                  className="h-[88px] w-[88px] shrink-0 rounded-[14px] border border-line bg-linen object-cover"
                />
                <div className="min-w-0">
                  <h3 className="font-serif text-[20px] leading-snug text-ink">{item.name}</h3>
                  <p className="mt-1 text-[13px] text-cocoa">{item.variant}</p>
                  <p className="mt-1 text-[13px] text-muted">
                    Qty {item.qty} · <span className="font-semibold text-ink tabular-nums">{formatINR(item.price)}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-ivory/50 px-6 py-3.5">
        <button type="button" onClick={() => onHelp(order)} className="text-[13px] font-semibold text-ink hover:text-rose">
          Need help with this order? →
        </button>
        <div className="flex items-center gap-4 text-[13px] font-semibold">
          <button type="button" className="text-cocoa hover:text-ink" onClick={() => onInvoice(order)}>
            Invoice
          </button>
          <button type="button" className="rounded-full bg-ink px-4 py-1.5 text-ivory transition-colors hover:bg-rose" onClick={onBuyAgain}>
            Order again
          </button>
        </div>
      </div>
    </article>
  )
}

function Meta({ label, value }) {
  return (
    <div>
      <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-soft">{label}</p>
      <p className="mt-0.5 text-[13px] font-medium text-ink tabular-nums">{value}</p>
    </div>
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

function formatDate(value) {
  if (!value) return '-'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return value
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}
