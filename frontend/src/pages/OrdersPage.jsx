import ShopLayout from '../components/layout/ShopLayout'
import orderImg from '../assets/images/order-cake.png'
import pastImg from '../assets/images/product-2.png'

const trackingSteps = [
  { label: 'Order placed', done: true },
  { label: 'Baking', done: true },
  { label: 'Quality check', done: true },
  { label: 'Out for delivery', active: true },
  { label: 'Delivered', done: false },
]

export default function OrdersPage() {
  return (
    <ShopLayout>
      <div className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-8 sm:flex-row sm:items-end sm:justify-between sm:px-8 lg:px-10">
          <div>
            <h1 className="font-serif text-[40px] leading-none text-ink">My Orders</h1>
            <p className="mt-3 text-[15px] text-muted">Track, manage, and review your cake orders.</p>
          </div>
          <div>
            <label className="sr-only" htmlFor="order-range">Time range</label>
            <select id="order-range" className="h-10 rounded-[6px] border border-line2 bg-white px-4 text-[14px] text-ink outline-none focus:border-rose">
              <option>Last 30 days</option>
              <option>Last 3 months</option>
              <option>2026</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-10">
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_380px] items-start">
          <div className="space-y-6">
            {/* Current order */}
            <article className="rounded-[10px] border border-line bg-white overflow-hidden">
              <div className="flex flex-col gap-4 border-b border-line bg-paper px-6 py-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex flex-wrap gap-x-10 gap-y-4">
                  <Meta label="ORDER PLACED" value="12 April 2026" />
                  <Meta label="TOTAL" value="₹1,499" />
                  <Meta label="SHIP TO" value="Muthu Kumaran" />
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-[12px] font-semibold tracking-[0.04em] text-muted">ORDER # SL-2026-1048</p>
                  <div className="mt-2 flex gap-4 text-[13px] text-link">
                    <button className="hover:underline">View order details</button>
                    <button className="hover:underline">Invoice</button>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h2 className="font-serif text-[28px] text-ink">Arriving Tomorrow by 7 PM</h2>
                    <p className="mt-2 text-[14px] text-muted">Your custom cake is on the way. Handle with care!</p>
                  </div>
                  <span className="inline-flex self-start rounded-full bg-[#FFF3E8] px-4 py-2 text-[13px] font-medium text-[#B86A2B]">
                    Out for delivery
                  </span>
                </div>

                {/* Tracking */}
                <div className="mt-8">
                  <div className="relative">
                    <div className="h-2 w-full rounded-full bg-[#EBEBE8]">
                      <div className="h-2 rounded-full bg-rose" style={{ width: '72%' }} />
                    </div>
                    <div className="mt-4 grid grid-cols-5 gap-2">
                      {trackingSteps.map((s) => (
                        <div key={s.label} className="text-center">
                          <div className="mx-auto -mt-[30px] mb-3 flex h-[18px] w-[18px] items-center justify-center">
                            <span
                              className={`h-3.5 w-3.5 rounded-full border-2 ${
                                s.done || s.active ? 'border-rose bg-rose' : 'border-[#D4D4D0] bg-white'
                              } ${s.active ? 'ring-4 ring-rose/15' : ''}`}
                            />
                          </div>
                          <p className={`text-[12px] sm:text-[13px] leading-[1.4] ${s.done || s.active ? 'text-ink font-medium' : 'text-soft'}`}>
                            {s.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-6 border-t border-line pt-6 lg:flex-row lg:items-start">
                  <div className="flex gap-5 min-w-0 flex-1">
                    <img src={orderImg} alt="Midnight Chocolate Truffle Cake" className="h-[110px] w-[110px] rounded-[8px] object-cover bg-paper shrink-0" />
                    <div className="min-w-0">
                      <h3 className="text-[20px] font-semibold text-ink">Midnight Chocolate Truffle Cake</h3>
                      <p className="mt-2 text-[14px] text-muted">Variant: 1 kg | Eggless | Message: &quot;Happy Birthday!&quot;</p>
                      <p className="mt-2 text-[14px] text-muted">Qty: 1</p>
                      <p className="mt-3 text-[18px] font-semibold text-ink">₹1,499</p>
                    </div>
                  </div>
                  <div className="flex w-full flex-col gap-3 lg:w-[220px]">
                    <button className="btn-primary !py-3 !px-5 w-full">Track package</button>
                    <button className="btn-secondary !py-3 !px-5 w-full">Download invoice</button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-line bg-[#FCFBFA] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[14px] text-muted">Need help with this order?</p>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-link">
                  <button className="hover:underline">Cancel order</button>
                  <button className="hover:underline">Return/Replace</button>
                  <button className="hover:underline">Buy again</button>
                  <button className="hover:underline">Get support</button>
                </div>
              </div>
            </article>

            {/* Past order */}
            <article className="rounded-[10px] border border-line bg-white overflow-hidden">
              <div className="flex flex-col gap-3 border-b border-line bg-paper px-6 py-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex flex-wrap gap-x-10 gap-y-3">
                  <Meta label="DELIVERED" value="28 March 2026" />
                  <Meta label="TOTAL" value="₹2,999" />
                </div>
                <div className="sm:text-right">
                  <p className="text-[12px] font-semibold tracking-[0.04em] text-muted">ORDER # SL-2026-0982</p>
                  <button className="mt-2 text-[13px] text-link hover:underline">View invoice</button>
                </div>
              </div>
              <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
                <img src={pastImg} alt="Classic Vanilla Wedding Cake" className="h-[84px] w-[84px] rounded-[8px] object-cover bg-paper shrink-0" />
                <div className="min-w-0 flex-1">
                  <h3 className="text-[18px] font-semibold text-ink">Classic Vanilla Wedding Cake</h3>
                  <p className="mt-1 text-[14px] text-muted">Delivered on 28 March | Qty: 1</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button className="rounded-[6px] border border-line2 px-4 py-2.5 text-[14px] font-medium text-ink hover:bg-cream">Buy it again</button>
                  <button className="rounded-[6px] border border-line2 px-4 py-2.5 text-[14px] font-medium text-ink hover:bg-cream">Leave feedback</button>
                </div>
              </div>
            </article>
          </div>

          {/* Side */}
          <aside className="space-y-6">
            <div className="rounded-[10px] border border-line bg-white p-6">
              <h2 className="font-serif text-[26px] text-ink">Order summary</h2>
              <div className="mt-5 space-y-3 text-[14px]">
                <Row label="Items (1)" value="₹1,499" />
                <Row label="Delivery" value="FREE" valueClass="text-success font-medium" />
                <Row label="Discount" value="-₹400" valueClass="text-success" />
                <Row label="Tax (GST 5%)" value="₹75" />
              </div>
              <div className="my-4 border-t border-line" />
              <div className="flex items-center justify-between text-[15px]">
                <span className="font-semibold text-ink">Order total</span>
                <span className="font-semibold text-ink">₹1,174</span>
              </div>
              <p className="mt-3 text-[13px] text-muted">Paid via UPI</p>
              <button className="btn-secondary w-full mt-5 !py-3">Download invoice (PDF)</button>
            </div>

            <div className="rounded-[10px] border border-line bg-white p-6">
              <h2 className="font-serif text-[24px] text-ink">Delivery address</h2>
              <p className="mt-4 text-[15px] font-semibold text-ink">Muthu Kumaran</p>
              <p className="mt-2 text-[14px] leading-[1.8] text-muted">
                12, Anna Nagar East, Chennai,
                <br />
                Tamil Nadu 600102, India.
                <br />
                Phone: +91 98765 43210
              </p>
            </div>
          </aside>
        </div>
      </div>
    </ShopLayout>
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
