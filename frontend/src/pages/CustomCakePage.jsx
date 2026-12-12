import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ShopLayout from '../components/layout/ShopLayout'
import heroCake from '../assets/images/hero-cake.png'
import { useStore } from '../context/StoreContext'
import { formatINR } from '../utils/format'

const shapes = ['Round', 'Square', 'Heart', 'Rectangle']
const sizes = [
  { label: '0.5 kg', serves: '4-6 servings', price: 699 },
  { label: '1 kg', serves: '8-10 servings', price: 1199 },
  { label: '1.5 kg', serves: '12-15 servings', price: 1699 },
  { label: '2 kg', serves: '18-20 servings', price: 2199 },
]
const flavors = ['Vanilla bean', 'Chocolate', 'Red velvet', 'Butterscotch', 'Strawberry', 'Lemon zest', 'Pistachio', 'Coffee']
const fillings = ['Whipped cream', 'Chocolate ganache', 'Strawberry compote', 'Cream cheese', 'Mango mousse', 'Salted caramel']
const dietary = ['Eggless', 'Sugar-free', 'Gluten-free', 'Vegan']
const frostings = ['Buttercream', 'Fondant', 'Whipped cream', 'Ganache drip', 'Naked cake', 'Drip style']
const colors = [
  { name: 'Blush pink', value: '#EBCDC8' },
  { name: 'Ivory', value: '#F5EFE6' },
  { name: 'Sage', value: '#C9D6C3' },
  { name: 'Lilac', value: '#D8CEE8' },
  { name: 'Sky', value: '#CFE0EA' },
  { name: 'Peach', value: '#F0D6C8' },
  { name: 'Cocoa', value: '#C9B7A8' },
]
const toppings = ['Fresh fruits', 'Macarons', 'Chocolate drizzle', 'Edible flowers', 'Sprinkles', 'Custom topper', 'Candles', 'Photo print', 'Gold leaf', 'Choco shards', 'Pearls']

function OptionChip({ active, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-[6px] border px-4 py-2.5 text-[14px] transition-colors ${
        active ? 'border-rose bg-blush text-ink font-medium' : 'border-line2 bg-white text-muted hover:border-rose/50 hover:text-ink'
      }`}
    >
      {children}
    </button>
  )
}

function SectionCard({ step, title, subtitle, children }) {
  return (
    <div className="rounded-[10px] border border-line bg-white p-6 sm:p-7">
      <div className="mb-5">
        <h2 className="text-[20px] font-semibold text-ink">
          <span className="text-rose mr-2">{step}.</span>
          {title}
        </h2>
        <p className="mt-1 text-[14px] text-muted">{subtitle}</p>
      </div>
      {children}
    </div>
  )
}

export default function CustomCakePage() {
  const { addCustomCakeToCart, notify } = useStore()
  const navigate = useNavigate()
  const [shape, setShape] = useState('Round')
  const [size, setSize] = useState(sizes[2])
  const [flavor, setFlavor] = useState('Vanilla bean')
  const [filling, setFilling] = useState('Whipped cream')
  const [diet, setDiet] = useState(['Eggless'])
  const [frosting, setFrosting] = useState('Buttercream')
  const [color, setColor] = useState(colors[0])
  const [selectedToppings, setSelectedToppings] = useState(['Fresh fruits', 'Edible flowers', 'Gold leaf'])
  const [message, setMessage] = useState('Happy Birthday, Ananya!')
  const [photoName, setPhotoName] = useState('')
  const [deliveryDate, setDeliveryDate] = useState('')
  const [qty, setQty] = useState(1)
  const [occasion, setOccasion] = useState('')
  const [recipient, setRecipient] = useState('')
  const [contact, setContact] = useState('')
  const [deliveryMode, setDeliveryMode] = useState('Delivery')
  const [timeSlot, setTimeSlot] = useState('')
  const [errors, setErrors] = useState({})

  const toggleMulti = (list, setList, value) => {
    setList((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]))
  }

  const pricing = useMemo(() => {
    const base = size.price
    const extraToppings = Math.max(0, selectedToppings.length - 2) * 80
    const fondant = frosting === 'Fondant' ? 250 : 0
    const dietaryExtra = (diet.includes('Gluten-free') ? 150 : 0) + (diet.includes('Vegan') ? 150 : 0)
    const unit = base + extraToppings + fondant + dietaryExtra
    return { base, extraToppings, fondant, dietaryExtra, unit, total: unit * qty }
  }, [size, selectedToppings, frosting, diet, qty])

  const handlePhoto = (e) => {
    const file = e.target.files?.[0]
    if (file) setPhotoName(file.name)
  }

  const config = {
    shape, size, flavor, filling, diet, frosting, color, selectedToppings, message, photoName, deliveryDate, qty,
    occasion, recipient, contact, deliveryMode, timeSlot,
    total: pricing.total, image: heroCake,
  }

  const validate = () => {
    const next = {}
    if (!deliveryDate) next.deliveryDate = 'Please select a delivery date.'
    if (!timeSlot) next.timeSlot = 'Please select a preferred time slot.'
    if (!occasion.trim()) next.occasion = 'Please tell us the occasion.'
    if (!recipient.trim()) next.recipient = 'Please add who the cake is for.'
    if (!contact.trim() || contact.trim().length < 8) next.contact = 'Please add a contact number for order confirmation.'
    if (!message.trim()) next.message = 'Please add a cake message (or write "No message").'
    if (selectedToppings.length === 0) next.toppings = 'Please select at least one topping/decoration.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleAdd = () => {
    if (!validate()) {
      notify('Please complete the required custom cake details.', 'error')
      return false
    }
    addCustomCakeToCart(config)
    return true
  }

  const handleSave = () => {
    try {
      localStorage.setItem('sugarloom_custom_draft', JSON.stringify(config))
    } catch {
      // ignore
    }
    notify('Design saved locally (demo)')
  }

  return (
    <ShopLayout>
      <div className="border-b border-line bg-cream/60">
        <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-10">
          <p className="section-kicker">CUSTOM CAKE BUILDER</p>
          <h1 className="mt-3 font-serif text-[40px] leading-[1.1] text-ink sm:text-[48px]">Design your dream cake.</h1>
          <p className="mt-3 max-w-[640px] text-[16px] leading-[1.8] text-muted">
            Choose your shape, flavors, frosting, and finishing touches. We&apos;ll handcraft it fresh for your celebration.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-10">
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_360px] items-start">
          <div className="space-y-6">
            <SectionCard step="1" title="Shape & Size" subtitle="Pick the base shape and how many people you'd like to serve.">
              <p className="text-[14px] font-medium text-ink mb-3">Shape</p>
              <div className="flex flex-wrap gap-3">
                {shapes.map((s) => (
                  <OptionChip key={s} active={shape === s} onClick={() => setShape(s)}>{s}</OptionChip>
                ))}
              </div>
              <p className="text-[14px] font-medium text-ink mt-6 mb-3">Size</p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {sizes.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`rounded-[8px] border p-4 text-left transition-colors ${
                      size.label === s.label ? 'border-rose bg-blush' : 'border-line2 bg-white hover:border-rose/40'
                    }`}
                  >
                    <p className="text-[16px] font-semibold text-ink">{s.label}</p>
                    <p className="mt-1 text-[13px] text-muted">{s.serves}</p>
                    <p className="mt-3 text-[14px] font-medium text-ink">{formatINR(s.price)}</p>
                  </button>
                ))}
              </div>
            </SectionCard>

            <SectionCard step="2" title="Flavor & Filling" subtitle="Choose a sponge flavor and a delicious filling.">
              <p className="text-[14px] font-medium text-ink mb-3">Flavor</p>
              <div className="flex flex-wrap gap-3">
                {flavors.map((f) => (
                  <OptionChip key={f} active={flavor === f} onClick={() => setFlavor(f)}>{f}</OptionChip>
                ))}
              </div>
              <p className="text-[14px] font-medium text-ink mt-6 mb-3">Filling</p>
              <div className="flex flex-wrap gap-3">
                {fillings.map((f) => (
                  <OptionChip key={f} active={filling === f} onClick={() => setFilling(f)}>{f}</OptionChip>
                ))}
              </div>
              <p className="text-[14px] font-medium text-ink mt-6 mb-3">Dietary preference</p>
              <div className="flex flex-wrap gap-3">
                {dietary.map((d) => (
                  <OptionChip key={d} active={diet.includes(d)} onClick={() => toggleMulti(diet, setDiet, d)}>{d}</OptionChip>
                ))}
              </div>
            </SectionCard>

            <SectionCard step="3" title="Frosting & Color" subtitle="Set the style and pick a color theme.">
              <p className="text-[14px] font-medium text-ink mb-3">Frosting style</p>
              <div className="flex flex-wrap gap-3">
                {frostings.map((f) => (
                  <OptionChip key={f} active={frosting === f} onClick={() => setFrosting(f)}>{f}</OptionChip>
                ))}
              </div>
              <p className="text-[14px] font-medium text-ink mt-6 mb-3">Color theme</p>
              <div className="flex flex-wrap gap-4">
                {colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColor(c)}
                    className="group flex flex-col items-center gap-2"
                    aria-label={c.name}
                    aria-pressed={color.name === c.name}
                  >
                    <span className={`flex h-11 w-11 items-center justify-center rounded-full border-2 transition-all ${color.name === c.name ? 'border-rose scale-105' : 'border-transparent group-hover:border-line2'}`}>
                      <span className="h-9 w-9 rounded-full border border-black/5" style={{ backgroundColor: c.value }} />
                    </span>
                    <span className={`text-[11px] ${color.name === c.name ? 'text-ink font-medium' : 'text-muted'}`}>{c.name}</span>
                  </button>
                ))}
              </div>
            </SectionCard>

            <SectionCard step="4" title="Toppings & Decorations" subtitle="Add the finishing touches (first 2 included, extras +₹80 each).">
              <div className="flex flex-wrap gap-3">
                {toppings.map((t) => (
                  <OptionChip key={t} active={selectedToppings.includes(t)} onClick={() => toggleMulti(selectedToppings, setSelectedToppings, t)}>
                    {t}
                  </OptionChip>
                ))}
              </div>
            </SectionCard>

            <SectionCard step="5" title="Message & Reference Photo" subtitle="Add a cake message and the details we need to make it personal.">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[14px] font-medium text-ink">Occasion <span className="text-rose">*</span></span>
                  <input type="text" value={occasion} onChange={(e) => setOccasion(e.target.value)} placeholder="e.g. Birthday, Wedding" className="input-field mt-2" />
                  {errors.occasion && <span className="mt-2 block text-[12px] text-[#C94B4B]">{errors.occasion}</span>}
                </label>
                <label className="block">
                  <span className="text-[14px] font-medium text-ink">Recipient name <span className="text-rose">*</span></span>
                  <input type="text" value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="Who is this cake for?" className="input-field mt-2" />
                  {errors.recipient && <span className="mt-2 block text-[12px] text-[#C94B4B]">{errors.recipient}</span>}
                </label>
              </div>
              <label className="block mt-5">
                <span className="text-[14px] font-medium text-ink">Cake message <span className="text-rose">*</span></span>
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="e.g. Happy Birthday! (or write 'No message')"
                  className="input-field mt-2"
                  maxLength={60}
                />
                <div className="mt-2 flex items-center justify-between gap-3">
                  <span className="text-[12px] text-soft">{message.length}/60 characters</span>
                  {errors.message && <span className="text-[12px] text-[#C94B4B]">{errors.message}</span>}
                </div>
              </label>
              <div className="mt-5">
                <p className="text-[14px] font-medium text-ink mb-2">Reference photo (optional)</p>
                <label className="flex cursor-pointer items-center gap-4 rounded-[8px] border border-dashed border-line2 bg-paper px-5 py-5 hover:border-rose/50 transition-colors">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white border border-line text-[20px] text-muted">+</span>
                  <span className="min-w-0">
                    <span className="block text-[14px] font-medium text-ink">{photoName || 'Upload reference photo (optional)'}</span>
                    <span className="block text-[13px] text-muted mt-0.5">PNG, JPG up to 10MB (demo: file name only)</span>
                  </span>
                  <input type="file" accept="image/png,image/jpeg" className="hidden" onChange={handlePhoto} />
                </label>
              </div>
              {errors.toppings && <p className="mt-4 text-[13px] text-[#C94B4B]">{errors.toppings}</p>}
            </SectionCard>

            <SectionCard step="6" title="Delivery & Contact" subtitle="We need these details to confirm and schedule your custom cake.">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[14px] font-medium text-ink">Delivery mode</span>
                  <select value={deliveryMode} onChange={(e) => setDeliveryMode(e.target.value)} className="input-field mt-2">
                    <option>Delivery</option>
                    <option>Pickup</option>
                  </select>
                </label>
                <label className="block">
                  <span className="text-[14px] font-medium text-ink">Preferred time slot <span className="text-rose">*</span></span>
                  <select value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)} className="input-field mt-2">
                    <option value="">Select a time slot</option>
                    <option>10:00 AM - 12:00 PM</option>
                    <option>12:00 PM - 2:00 PM</option>
                    <option>2:00 PM - 5:00 PM</option>
                    <option>5:00 PM - 8:00 PM</option>
                  </select>
                  {errors.timeSlot && <span className="mt-2 block text-[12px] text-[#C94B4B]">{errors.timeSlot}</span>}
                </label>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 mt-5">
                <label className="block">
                  <span className="text-[14px] font-medium text-ink">Preferred delivery date <span className="text-rose">*</span></span>
                  <input type="date" value={deliveryDate} onChange={(e) => setDeliveryDate(e.target.value)} className="input-field mt-2" />
                  {errors.deliveryDate && <span className="mt-2 block text-[12px] text-[#C94B4B]">{errors.deliveryDate}</span>}
                </label>
                <label className="block">
                  <span className="text-[14px] font-medium text-ink">Quantity</span>
                  <select value={qty} onChange={(e) => setQty(Number(e.target.value))} className="input-field mt-2">
                    {[1,2,3,4,5].map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                </label>
              </div>
              <label className="block mt-5">
                <span className="text-[14px] font-medium text-ink">Contact number (for confirmation) <span className="text-rose">*</span></span>
                <input type="tel" value={contact} onChange={(e) => setContact(e.target.value)} placeholder="+91 98765 43210" className="input-field mt-2" />
                {errors.contact && <span className="mt-2 block text-[12px] text-[#C94B4B]">{errors.contact}</span>}
              </label>
              <p className="mt-3 text-[13px] text-muted">Demo note: final slot confirmation and delivery address will be handled at checkout/backend later.</p>
            </SectionCard>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="btn-secondary !px-6">
                Back to top
              </button>
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={handleSave} className="btn-secondary !px-6">Save design</button>
                <button type="button" onClick={handleAdd} className="btn-primary">Add custom cake to cart</button>
              </div>
            </div>
          </div>

          <aside className="rounded-[10px] border border-line bg-white p-6 xl:sticky xl:top-6">
            <h2 className="font-serif text-[28px] text-ink">Your custom cake</h2>
            <div className="mt-5 overflow-hidden rounded-[8px] bg-cream aspect-[4/3]">
              <img src={heroCake} alt="Custom cake preview" className="h-full w-full object-cover" />
            </div>
            <dl className="mt-6 space-y-3 text-[14px]">
              <SummaryRow label="Shape" value={shape} />
              <SummaryRow label="Size" value={`${size.label} (${size.serves})`} />
              <SummaryRow label="Flavor" value={flavor} />
              <SummaryRow label="Filling" value={filling} />
              <SummaryRow label="Frosting" value={frosting} />
              <SummaryRow label="Color" value={color.name} />
              <SummaryRow label="Toppings" value={selectedToppings.length ? selectedToppings.join(', ') : 'None'} />
              <SummaryRow label="Dietary" value={diet.length ? diet.join(', ') : 'None'} />
              <SummaryRow label="Occasion" value={occasion || 'Required'} />
              <SummaryRow label="Recipient" value={recipient || 'Required'} />
              <SummaryRow label="Message" value={message || 'Required'} />
              <SummaryRow label="Contact" value={contact || 'Required'} />
              <SummaryRow label="Delivery" value={`${deliveryMode}${timeSlot ? `, ${timeSlot}` : ', time slot required'}`} />
              <SummaryRow label="Delivery date" value={deliveryDate || 'Select a date'} />
              <SummaryRow label="Quantity" value={String(qty)} />
            </dl>
            {(!deliveryDate || !timeSlot || !occasion.trim() || !recipient.trim() || !contact.trim() || !message.trim()) && (
              <p className="mt-4 rounded-[6px] border border-[#F2D9D2] bg-[#FFF8F6] px-3 py-2 text-[12px] leading-[1.7] text-[#A64B3C]">
                Add required details (occasion, recipient, message, contact, delivery date, time slot) before adding to cart.
              </p>
            )}

            <div className="my-5 border-t border-line" />
            <div className="space-y-2 text-[14px]">
              <Row label="Base price" value={formatINR(pricing.base)} />
              <Row label="Extra toppings" value={formatINR(pricing.extraToppings)} />
              <Row label="Frosting add-on" value={formatINR(pricing.fondant)} />
              <Row label="Dietary add-ons" value={formatINR(pricing.dietaryExtra)} />
              <Row label="Unit price" value={formatINR(pricing.unit)} />
            </div>
            <div className="my-4 border-t border-line" />
            <div className="flex items-end justify-between gap-4">
              <span className="text-[15px] font-medium text-ink">Estimated total</span>
              <span className="font-serif text-[28px] text-ink">{formatINR(pricing.total)}</span>
            </div>
            <p className="mt-3 text-[12px] leading-[1.7] text-muted">
              Frontend estimate only. Final price may vary based on design complexity and will be confirmed by backend.
            </p>
            <button type="button" onClick={handleAdd} className="btn-primary w-full mt-5">Add to cart</button>
            <button type="button" onClick={() => { if (handleAdd()) navigate('/cart') }} className="mt-3 inline-flex w-full items-center justify-center rounded-[6px] border border-line2 bg-white px-6 py-3.5 text-[14px] font-medium text-ink hover:bg-cream transition-colors">
              Add & go to cart
            </button>
            <button type="button" onClick={handleSave} className="mt-3 inline-flex w-full items-center justify-center rounded-[6px] border border-line2 bg-white px-6 py-3.5 text-[14px] font-medium text-ink hover:bg-cream transition-colors">
              Save design
            </button>
          </aside>
        </div>
      </div>
    </ShopLayout>
  )
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="text-muted shrink-0">{label}</dt>
      <dd className="text-ink font-medium text-right">{value}</dd>
    </div>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-muted">{label}</span>
      <span className="text-ink">{value}</span>
    </div>
  )
}
