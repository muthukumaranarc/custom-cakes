import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import ShopLayout from '../components/layout/ShopLayout'
import { useStore } from '../context/StoreContext'
import { formatINR } from '../utils/format'
import orderImg from '../assets/images/order-cake.png'
import pastImg from '../assets/images/product-2.png'

const statusSteps = ['Order placed', 'Baking', 'Quality check', 'Out for delivery', 'Delivered']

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
    const rows = order.items.map((it) => `<tr><td style="padding:8px;border-bottom:1px solid #eee">${it.name}<div style="color:#666;font-size:12px">${it.variant || ''}</div></td><td style="padding:8px;border-bottom:1px solid #eee">${it.qty}</td><td style="padding:8px;border-bottom:1px solid #eee">${formatINR(it.price)}</td></tr>`).join('')
    win.document.write(`<!doctype html><html><head><title>Invoice ${order.id}</title></head><body style="font-family:Inter,Arial,sans-serif;padding:32px;color:#1c1c1a">
      <h1 style="margin:0">Sugarloom</h1><p style="color:#666">Invoice for ${order.id}</p>
      <p><strong>Placed:</strong> ${order.placedAt}<br/><strong>Customer:</strong> ${order.customer.name}<br/><strong>Payment:</strong> ${order.payment}</p>
      <table style="width:100%;border-collapse:collapse;margin-top:16px"><thead><tr><th align="left">Item</th><th align="left">Qty</th><th align="left">Price</th></tr></thead><tbody>${rows}</tbody></table>
      <div style="margin-top:20px;max-width:320px;margin-left:auto">
        <p>Subtotal: ${formatINR(order.totals.subtotal)}</p><p>Discount: -${formatINR(order.totals.discount)}</p><p>Delivery: ${order.totals.delivery === 0 ? 'FREE' : formatINR(order.totals.delivery)}</p><p>GST: ${formatINR(order.totals.gst)}</p><h3>Grand total: ${formatINR(order.totals.grandTotal)}</h3>
      </div>
      <p style="color:#666;font-size:12px;margin-top:24px">Demo invoice generated from frontend sample data.</p>
      <script>window.print()</script>
    </body></html>`)
    win.document.close()
  }

  const onHelp = (order) => {
    navigate('/help', { state: { orderId: order.id } })
  }

  return (
    <ShopLayout>
      <div className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-8 sm:flex-row sm:items-end sm:justify-between sm:px-8 lg:px-10">
          <div>
            <h1 className="font-serif text-[40px] leading-none text-ink">My Orders</h1>
            <p className="mt-3 text-[15px] text-muted">Track, manage, and review your cake orders.</p>
            {placedOrderId && <p className="mt-2 text-[14px] text-success">Order {placedOrderId} placed successfully (demo).</p>}
          </div>
          <div>
            <label className="sr-only" htmlFor="order-range">Time range</label>
            <select id="order-range" value={range} onChange={(e) => setRange(e.target.value)} className="h-10 rounded-[6px] border border-line2 bg-white px-4 text-[14px] text-ink outline-none focus:border-rose">
              <option value="30">Last 30 days</option>
              <option value="90">Last 3 months</option>
              <option value="2026">2026</option>
              <option value="all">All orders</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-10">
        {orders.length === 0 ? (
          <div className="rounded-[10px] border border-line bg-paper p-10 text-center">
            <p className="font-serif text-[28px] text-ink">No orders in this period</p>
            <p className="mt-2 text-[14px] text-muted">Try a different time range or place a new order.</p>
            <Link to="/products" className="btn-primary mt-6 inline-flex">Shop cakes</Link>
          </div>
        ) : (
          <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_380px] items-start">
            <div className="space-y-6">
              {current && <OrderCard order={current} active onInvoice={onInvoice} onHelp={onHelp} onBuyAgain={() => { buyAgain(current.id); navigate('/cart') }} />}
              {past.map((order) => (
                <OrderCard key={order.id} order={order} onInvoice={onInvoice} onHelp={onHelp} onBuyAgain={() => { buyAgain(order.id); navigate('/cart') }} />
              ))}
            </div>

            <aside className="space-y-6">
              {current && (
                <>
                  <div className="rounded-[10px] border border-line bg-white p-6">
                    <h2 className="font-serif text-[26px] text-ink">Order summary</h2>
                    <p className="mt-1 text-[13px] text-muted">For order {current.id}</p>
                    <div className="mt-5 space-y-3 text-[14px]">
                      <Row label={`Items (${current.items.reduce((s, i) => s + i.qty, 0)})`} value={formatINR(current.totals.subtotal)} />
                      <Row label="Delivery" value={current.totals.delivery === 0 ? 'FREE' : formatINR(current.totals.delivery)} valueClass={current.totals.delivery === 0 ? 'text-success font-medium' : 'text-ink'} />
                      <Row label="Discount" value={`-${formatINR(current.totals.discount)}`} valueClass="text-success" />
                      <Row label="Tax (GST 5%)" value={formatINR(current.totals.gst)} />
                    </div>
                    <div className="my-4 border-t border-line" />
                    <div className="flex items-center justify-between text-[15px]">
                      <span className="font-semibold text-ink">Grand total</span>
                      <span className="font-semibold text-ink">{formatINR(current.totals.grandTotal)}</span>
                    </div>
                    <p className="mt-3 text-[13px] text-muted">Paid via {current.payment}</p>
                    <button onClick={() => onInvoice(current)} className="btn-secondary w-full mt-5 !py-3">Download invoice (PDF)</button>
                  </div>

                  <div className="rounded-[10px] border border-line bg-white p-6">
                    <h2 className="font-serif text-[24px] text-ink">Delivery address</h2>
                    <p className="mt-4 text-[15px] font-semibold text-ink">{current.customer.name}</p>
                    <p className="mt-2 text-[14px] leading-[1.8] text-muted">
                      {current.address.line1}, {current.address.city},
                      <br />
                      {current.address.state} {current.address.pincode}, {current.address.country}.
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
    <article className="rounded-[10px] border border-line bg-white overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-line bg-paper px-6 py-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-wrap gap-x-10 gap-y-4">
          <Meta label="ORDER PLACED" value={formatDate(order.placedAt)} />
          <Meta label="TOTAL" value={formatINR(order.totals.grandTotal)} />
          <Meta label="SHIP TO" value={order.customer.name} />
        </div>
        <div className="text-left sm:text-right">
          <p className="text-[12px] font-semibold tracking-[0.04em] text-muted">ORDER # {order.id}</p>
          <div className="mt-2 flex gap-4 text-[13px] text-link">
            <button className="hover:underline" onClick={() => onInvoice(order)}>View invoice</button>
            <Link className="hover:underline" to={`/feedback?order=${encodeURIComponent(order.id)}`}>Leave feedback</Link>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="font-serif text-[28px] text-ink">{isDelivered ? `Delivered on ${formatDate(order.deliveredAt || order.placedAt)}` : order.eta}</h2>
            <p className="mt-2 text-[14px] text-muted">{isDelivered ? 'Hope it made your celebration sweeter.' : 'Your cake order is being handled with care.'}</p>
          </div>
          <span className={`inline-flex self-start rounded-full px-4 py-2 text-[13px] font-medium ${isDelivered ? 'bg-successBg text-success' : 'bg-[#FFF3E8] text-[#B86A2B]'}`}>
            {isDelivered ? 'Delivered' : 'In progress'}
          </span>
        </div>

        {active && !isDelivered && (
          <div className="mt-8">
            <div className="relative">
              <div className="h-2 w-full rounded-full bg-[#EBEBE8]">
                <div className="h-2 rounded-full bg-rose" style={{ width: `${(order.statusIndex / (statusSteps.length - 1)) * 100}%` }} />
              </div>
              <div className="mt-4 grid grid-cols-5 gap-2">
                {statusSteps.map((label, i) => {
                  const st = stepState(i, order.statusIndex)
                  return (
                    <div key={label} className="text-center">
                      <div className="mx-auto -mt-[30px] mb-3 flex h-[18px] w-[18px] items-center justify-center">
                        <span className={`h-3.5 w-3.5 rounded-full border-2 ${st === 'todo' ? 'border-[#D4D4D0] bg-white' : 'border-rose bg-rose'} ${st === 'active' ? 'ring-4 ring-rose/15' : ''}`} />
                      </div>
                      <p className={`text-[12px] sm:text-[13px] leading-[1.4] ${st === 'todo' ? 'text-soft' : 'text-ink font-medium'}`}>{label}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 space-y-5 border-t border-line pt-6">
          {order.items.map((item, idx) => (
            <div key={idx} className="flex flex-col gap-6 lg:flex-row lg:items-start">
              <div className="flex gap-5 min-w-0 flex-1">
                <img src={item.image || (idx === 0 ? orderImg : pastImg)} alt={item.name} className="h-[100px] w-[100px] rounded-[8px] object-cover bg-paper shrink-0" />
                <div className="min-w-0">
                  <h3 className="text-[20px] font-semibold text-ink">{item.name}</h3>
                  <p className="mt-2 text-[14px] text-muted">{item.variant}</p>
                  <p className="mt-2 text-[14px] text-muted">Qty: {item.qty}</p>
                  <p className="mt-3 text-[18px] font-semibold text-ink">{formatINR(item.price)}</p>
                </div>
              </div>
              {active && idx === 0 && (
                <div className="flex w-full flex-col gap-3 lg:w-[220px]">
                  <button onClick={() => onHelp(order)} className="btn-primary !py-3 !px-5 w-full">Get support</button>
                  <button onClick={() => onInvoice(order)} className="btn-secondary !py-3 !px-5 w-full">Download invoice</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-line bg-[#FCFBFA] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[14px] text-muted">Need help with this order?</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-link">
          <button className="hover:underline" onClick={() => onHelp(order)}>Get support</button>
          <button className="hover:underline" onClick={onBuyAgain}>Buy again</button>
          <button className="hover:underline" onClick={() => onInvoice(order)}>Invoice</button>
        </div>
      </div>
    </article>
  )
}

function Meta({ label, value }) {
  return (
    <div>
      <p className="text-[11px] font-semibold tracking-[0.08em] text-soft uppercase">{label}</p>
      <p className="mt-1 text-[14px] text-ink">{value}</p>
    </div>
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

function formatDate(value) {
  if (!value) return '-'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return value
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
}
