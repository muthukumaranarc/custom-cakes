import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import ShopLayout from '../components/layout/ShopLayout'
import CakePreviewVisual from '../components/customizer/CakePreviewVisual'
import heroCake from '../assets/images/hero-cake.png'
import { useStore } from '../context/StoreContext'
import { formatINR } from '../utils/format'

const shapes = ['Round', 'Square', 'Heart', 'Rectangle']
const sizes = [
  { label: '0.5 kg', serves: '4–6 servings', price: 799 },
  { label: '1 kg', serves: '8–10 servings', price: 1299 },
  { label: '1.5 kg', serves: '12–15 servings', price: 1799 },
  { label: '2 kg', serves: '18–22 servings (2-Tier)', price: 2499 },
]
const flavors = ['Vanilla bean', 'Chocolate', 'Red velvet', 'Butterscotch', 'Strawberry', 'Lemon zest', 'Pistachio', 'Coffee']
const fillings = ['Whipped cream', 'Chocolate ganache', 'Strawberry compote', 'Cream cheese', 'Mango mousse', 'Salted caramel']
const dietary = ['Eggless', 'Sugar-free', 'Gluten-free', 'Vegan']
const frostings = ['Buttercream', 'Fondant', 'Whipped cream', 'Ganache drip', 'Naked cake']
const colors = [
  { name: 'Blush pink', value: '#EBCDC8' },
  { name: 'Ivory', value: '#F5EFE6' },
  { name: 'Sage', value: '#C9D6C3' },
  { name: 'Lilac', value: '#D8CEE8' },
  { name: 'Sky', value: '#CFE0EA' },
  { name: 'Peach', value: '#F0D6C8' },
  { name: 'Cocoa', value: '#C9B7A8' },
]
const toppings = [
  'Fresh fruits',
  'Macarons',
  'Chocolate drizzle',
  'Edible flowers',
  'Sprinkles',
  'Custom topper',
  'Candles',
  'Gold leaf',
  'Choco shards',
  'Pearls',
]

function OptionChip({ active, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-all ${
        active
          ? 'border-rose bg-blush text-ink shadow-soft'
          : 'border-line2 bg-white text-cocoa hover:border-rose/50 hover:text-ink'
      }`}
    >
      {children}
    </button>
  )
}

function SectionCard({ step, title, subtitle, children }) {
  return (
    <section className="rounded-[20px] border border-line bg-white p-6 shadow-soft sm:p-7">
      <div className="mb-5 border-b border-line/70 pb-4">
        <h2 className="font-serif text-[23px] leading-snug text-ink">
          <span className="mr-2.5 italic text-rose">{step}.</span>
          {title}
        </h2>
        <p className="mt-1 text-[13px] text-cocoa">{subtitle}</p>
      </div>
      {children}
    </section>
  )
}

export default function CustomCakePage() {
  const { addCustomCakeToCart, notify } = useStore()
  const navigate = useNavigate()
  const location = useLocation()
  const preset = location.state?.preset

  const [shape, setShape] = useState('Round')
  const [size, setSize] = useState(sizes[1])
  const [flavor, setFlavor] = useState(preset?.flavor || 'Vanilla bean')
  const [filling, setFilling] = useState(preset?.filling || 'Whipped cream')
  const [diet, setDiet] = useState(['Eggless'])
  const [frosting, setFrosting] = useState(preset?.frosting || 'Buttercream')
  const [color, setColor] = useState(
    colors.find((c) => c.name === preset?.color) || colors[0],
  )
  const [selectedToppings, setSelectedToppings] = useState(['Fresh fruits', 'Edible flowers'])
  const [message, setMessage] = useState('Happy Birthday, Ananya!')
  const [photoName, setPhotoName] = useState('')
  const [photoPreview, setPhotoPreview] = useState('')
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
    if (!file) return
    setPhotoName(file.name)
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoPreview(reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  const clearPhoto = () => {
    setPhotoName('')
    setPhotoPreview('')
  }

  const config = {
    shape,
    size,
    flavor,
    filling,
    diet,
    frosting,
    color,
    selectedToppings,
    message,
    photoName,
    deliveryDate,
    qty,
    occasion,
    recipient,
    contact,
    deliveryMode,
    timeSlot,
    unitPrice: pricing.unit,
    total: pricing.total,
    image: photoPreview || heroCake,
  }

  const validate = () => {
    const next = {}
    if (!deliveryDate) next.deliveryDate = 'Please select a delivery date.'
    if (!timeSlot) next.timeSlot = 'Please select a preferred time slot.'
    if (!occasion.trim()) next.occasion = 'Please tell us the occasion.'
    if (!recipient.trim()) next.recipient = 'Please add who the cake is for.'
    if (!contact.trim() || contact.replace(/\D/g, '').length < 8) {
      next.contact = 'Please enter a valid 8+ digit phone number.'
    }
    if (!message.trim()) next.message = 'Please enter a message (or write "No message").'
    if (selectedToppings.length === 0) next.toppings = 'Please select at least one decoration.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleAdd = () => {
    if (!validate()) {
      notify('Please complete the highlighted details first.', 'error')
      return false
    }
    addCustomCakeToCart(config)
    return true
  }

  const handleSave = () => {
    try {
      const draft = { ...config, image: undefined }
      localStorage.setItem('sugarloom_custom_draft', JSON.stringify(draft))
    } catch {
      // ignore storage errors
    }
    notify('Custom design saved')
  }

  const missingSummary =
    !deliveryDate || !timeSlot || !occasion.trim() || !recipient.trim() || !contact.trim() || !message.trim()

  return (
    <ShopLayout>
      <section className="border-b border-line bg-linen/60">
        <div className="container-site py-10 sm:py-12">
          <p className="section-kicker">Custom Cake Studio</p>
          <h1 className="mt-2 font-serif text-[38px] leading-[1.08] tracking-[-0.02em] text-ink sm:text-[48px]">
            Compose your bespoke cake.
          </h1>
          <p className="mt-3 max-w-[640px] text-[15px] leading-[1.75] text-cocoa">
            Tailor silhouette, sponge, buttercream palette, and hand-piped inscription—watch your cake update live on the right.
          </p>
          {location.state?.baseName && (
            <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-rose/30 bg-blush px-4 py-1.5 text-[12px] font-medium text-roseDark">
              Inspired by: {location.state.baseName}
            </p>
          )}
        </div>
      </section>

      <div className="container-site py-8 sm:py-12">
        <div className="grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_390px]">
          <div className="space-y-6">
            <SectionCard step="01" title="Silhouette & Serving Size" subtitle="Choose your cake shape and guest count.">
              <p className="mb-3 text-[13px] font-semibold text-ink">Shape</p>
              <div className="flex flex-wrap gap-2.5">
                {shapes.map((s) => (
                  <OptionChip key={s} active={shape === s} onClick={() => setShape(s)}>
                    {s}
                  </OptionChip>
                ))}
              </div>
              <p className="mb-3 mt-6 text-[13px] font-semibold text-ink">Weight &amp; Servings</p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {sizes.map((s) => {
                  const active = size.label === s.label
                  return (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setSize(s)}
                      className={`rounded-[14px] border p-4 text-left transition-all ${
                        active ? 'border-rose bg-blush/70 shadow-soft' : 'border-line2 bg-white hover:border-rose/40'
                      }`}
                    >
                      <p className="text-[15px] font-semibold text-ink">{s.label}</p>
                      <p className="mt-1 text-[12px] text-muted">{s.serves}</p>
                      <p className="mt-3 font-serif text-[18px] text-ink tabular-nums">{formatINR(s.price)}</p>
                    </button>
                  )
                })}
              </div>
            </SectionCard>

            <SectionCard step="02" title="Sponge, Filling & Recipe" subtitle="Pair a freshly baked sponge with a signature filling.">
              <p className="mb-3 text-[13px] font-semibold text-ink">Sponge Flavor</p>
              <div className="flex flex-wrap gap-2.5">
                {flavors.map((f) => (
                  <OptionChip key={f} active={flavor === f} onClick={() => setFlavor(f)}>
                    {f}
                  </OptionChip>
                ))}
              </div>
              <p className="mb-3 mt-6 text-[13px] font-semibold text-ink">Center Filling</p>
              <div className="flex flex-wrap gap-2.5">
                {fillings.map((f) => (
                  <OptionChip key={f} active={filling === f} onClick={() => setFilling(f)}>
                    {f}
                  </OptionChip>
                ))}
              </div>
              <p className="mb-3 mt-6 text-[13px] font-semibold text-ink">Dietary Preference</p>
              <div className="flex flex-wrap gap-2.5">
                {dietary.map((d) => (
                  <OptionChip key={d} active={diet.includes(d)} onClick={() => toggleMulti(diet, setDiet, d)}>
                    {d}
                  </OptionChip>
                ))}
              </div>
            </SectionCard>

            <SectionCard step="03" title="Finish & Color Palette" subtitle="Select frosting texture and your table palette.">
              <p className="mb-3 text-[13px] font-semibold text-ink">Frosting Finish</p>
              <div className="flex flex-wrap gap-2.5">
                {frostings.map((f) => (
                  <OptionChip key={f} active={frosting === f} onClick={() => setFrosting(f)}>
                    {f}
                  </OptionChip>
                ))}
              </div>
              <p className="mb-3 mt-6 text-[13px] font-semibold text-ink">Palette</p>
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
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-full border-2 transition-all ${
                        color.name === c.name ? 'scale-105 border-rose shadow-soft' : 'border-transparent group-hover:border-line2'
                      }`}
                    >
                      <span className="h-9 w-9 rounded-full border border-black/10" style={{ backgroundColor: c.value }} />
                    </span>
                    <span className={`text-[11px] ${color.name === c.name ? 'font-semibold text-ink' : 'text-muted'}`}>
                      {c.name}
                    </span>
                  </button>
                ))}
              </div>
            </SectionCard>

            <SectionCard step="04" title="Garnishes & Accents" subtitle="First 2 finishes included; additional accents +₹80 each.">
              <div className="flex flex-wrap gap-2.5">
                {toppings.map((t) => (
                  <OptionChip
                    key={t}
                    active={selectedToppings.includes(t)}
                    onClick={() => toggleMulti(selectedToppings, setSelectedToppings, t)}
                  >
                    {t}
                  </OptionChip>
                ))}
              </div>
              {errors.toppings && <p className="mt-4 text-[13px] text-[#B54141]">{errors.toppings}</p>}
            </SectionCard>

            <SectionCard step="05" title="Inscription & Moodboard" subtitle="Personalize your cake plaque and attach an optional inspiration photo.">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[13px] font-semibold text-ink">Occasion <span className="text-rose">*</span></span>
                  <input
                    type="text"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    placeholder="e.g. 30th Birthday, Engagement"
                    className="input-field mt-2"
                  />
                  {errors.occasion && <span className="mt-1.5 block text-[12px] text-[#B54141]">{errors.occasion}</span>}
                </label>
                <label className="block">
                  <span className="text-[13px] font-semibold text-ink">Celebrant Name <span className="text-rose">*</span></span>
                  <input
                    type="text"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    placeholder="Who are we celebrating?"
                    className="input-field mt-2"
                  />
                  {errors.recipient && <span className="mt-1.5 block text-[12px] text-[#B54141]">{errors.recipient}</span>}
                </label>
              </div>

              <label className="mt-5 block">
                <span className="text-[13px] font-semibold text-ink">Cake Inscription <span className="text-rose">*</span></span>
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="e.g. Happy Birthday, Ananya! (or 'No message')"
                  className="input-field mt-2"
                  maxLength={60}
                />
                <div className="mt-2 flex items-center justify-between gap-3">
                  <span className="text-[12px] text-soft tabular-nums">{message.length}/60 characters</span>
                  {errors.message && <span className="text-[12px] text-[#B54141]">{errors.message}</span>}
                </div>
              </label>

              <div className="mt-5">
                <p className="mb-2 text-[13px] font-semibold text-ink">Reference Moodboard Photo (Optional)</p>
                {photoPreview ? (
                  <div className="flex items-center justify-between gap-4 rounded-[14px] border border-line bg-ivory p-3.5">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <img src={photoPreview} alt="Reference upload preview" className="h-14 w-14 rounded-[10px] object-cover border border-line" />
                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-medium text-ink">{photoName}</p>
                        <p className="text-[12px] text-success">Attached to design brief</p>
                      </div>
                    </div>
                    <button type="button" onClick={clearPhoto} className="text-[13px] font-medium text-rose hover:underline shrink-0">
                      Remove
                    </button>
                  </div>
                ) : (
                  <label className="flex cursor-pointer items-center gap-4 rounded-[14px] border border-dashed border-line2 bg-ivory/60 px-5 py-4 transition-colors hover:border-rose/60 hover:bg-ivory">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-white text-[18px] text-cocoa">
                      +
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[14px] font-medium text-ink">Upload an inspiration sketch or photo</span>
                      <span className="mt-0.5 block text-[12px] text-muted">PNG or JPG up to 10MB</span>
                    </span>
                    <input type="file" accept="image/png,image/jpeg" className="hidden" onChange={handlePhoto} />
                  </label>
                )}
              </div>
            </SectionCard>

            <SectionCard step="06" title="Delivery & Confirmation" subtitle="Select your celebration date and time window.">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[13px] font-semibold text-ink">Fulfillment</span>
                  <select value={deliveryMode} onChange={(e) => setDeliveryMode(e.target.value)} className="input-field mt-2">
                    <option>Delivery</option>
                    <option>Studio Pickup (Anna Nagar)</option>
                  </select>
                </label>
                <label className="block">
                  <span className="text-[13px] font-semibold text-ink">Time Window <span className="text-rose">*</span></span>
                  <select value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)} className="input-field mt-2">
                    <option value="">Select a time slot</option>
                    <option>10:00 AM – 12:00 PM</option>
                    <option>12:00 PM – 2:00 PM</option>
                    <option>2:00 PM – 5:00 PM</option>
                    <option>5:00 PM – 8:00 PM</option>
                  </select>
                  {errors.timeSlot && <span className="mt-1.5 block text-[12px] text-[#B54141]">{errors.timeSlot}</span>}
                </label>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[13px] font-semibold text-ink">Celebration Date <span className="text-rose">*</span></span>
                  <input type="date" value={deliveryDate} onChange={(e) => setDeliveryDate(e.target.value)} className="input-field mt-2" />
                  {errors.deliveryDate && <span className="mt-1.5 block text-[12px] text-[#B54141]">{errors.deliveryDate}</span>}
                </label>
                <label className="block">
                  <span className="text-[13px] font-semibold text-ink">Quantity</span>
                  <select value={qty} onChange={(e) => setQty(Number(e.target.value))} className="input-field mt-2">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="mt-5 block">
                <span className="text-[13px] font-semibold text-ink">WhatsApp / Phone Number <span className="text-rose">*</span></span>
                <input
                  type="tel"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="input-field mt-2"
                />
                {errors.contact && <span className="mt-1.5 block text-[12px] text-[#B54141]">{errors.contact}</span>}
              </label>
            </SectionCard>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 xl:hidden">
              <button type="button" onClick={handleSave} className="btn-secondary !px-6">
                Save Draft
              </button>
              <button type="button" onClick={handleAdd} className="btn-rose">
                Add to Bag — {formatINR(pricing.total)}
              </button>
            </div>
          </div>

          {/* Sticky Live Studio Summary */}
          <aside className="rounded-[22px] border border-line bg-white p-6 shadow-card xl:sticky xl:top-[96px]">
            <CakePreviewVisual
              shape={shape}
              sizeLabel={size.label}
              flavor={flavor}
              frosting={frosting}
              color={color}
              selectedToppings={selectedToppings}
              message={message}
            />

            <div className="mt-5">
              <h2 className="font-serif text-[24px] leading-tight text-ink">Design Specification</h2>
              <dl className="mt-4 space-y-2.5 text-[13px]">
                <SummaryRow label="Shape & Size" value={`${shape} · ${size.label}`} />
                <SummaryRow label="Sponge & Filling" value={`${flavor} · ${filling}`} />
                <SummaryRow label="Finish & Palette" value={`${frosting} · ${color.name}`} />
                <SummaryRow label="Dietary" value={diet.length ? diet.join(', ') : 'Classic'} />
                <SummaryRow label="Accents" value={selectedToppings.length ? selectedToppings.join(', ') : 'None'} />
                <SummaryRow label="Occasion" value={occasion || 'Pending'} muted={!occasion} />
                <SummaryRow label="Delivery" value={deliveryDate ? `${deliveryMode} · ${deliveryDate}` : 'Date needed'} muted={!deliveryDate} />
              </dl>
            </div>

            {missingSummary && (
              <p className="mt-4 rounded-[12px] border border-rose/25 bg-blush/60 px-3.5 py-2.5 text-[12px] leading-[1.6] text-roseDark">
                Complete occasion, celebrant, inscription, phone, date, and time window before adding to bag.
              </p>
            )}

            <div className="my-5 border-t border-line" />
            <div className="space-y-1.5 text-[13px]">
              <Row label={`Base (${size.label})`} value={formatINR(pricing.base)} />
              {pricing.extraToppings > 0 && <Row label="Extra garnishes" value={formatINR(pricing.extraToppings)} />}
              {pricing.fondant > 0 && <Row label="Sculpted fondant finish" value={formatINR(pricing.fondant)} />}
              {pricing.dietaryExtra > 0 && <Row label="Specialty recipe" value={formatINR(pricing.dietaryExtra)} />}
              {qty > 1 && <Row label="Quantity" value={`× ${qty}`} />}
            </div>

            <div className="my-4 border-t border-line" />
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-[14px] font-semibold text-ink">Estimated Total</span>
              <span className="font-serif text-[30px] leading-none text-ink tabular-nums">
                {formatINR(pricing.total)}
              </span>
            </div>
            <p className="mt-2 text-[12px] leading-[1.6] text-muted">
              Our pastry chef confirms final floral/sculpting details with you on WhatsApp before baking.
            </p>

            <div className="mt-5 space-y-2.5">
              <button type="button" onClick={handleAdd} className="btn-rose w-full">
                Add Custom Cake to Bag
              </button>
              <button
                type="button"
                onClick={() => {
                  if (handleAdd()) navigate('/cart')
                }}
                className="btn-secondary w-full !py-3"
              >
                Add &amp; Proceed to Bag
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="w-full py-2 text-center text-[13px] font-medium text-cocoa transition-colors hover:text-rose"
              >
                Save design draft
              </button>
            </div>
          </aside>
        </div>
      </div>
    </ShopLayout>
  )
}

function SummaryRow({ label, value, muted = false }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="shrink-0 text-muted">{label}</dt>
      <dd className={`text-right font-medium ${muted ? 'text-rose/80' : 'text-ink'}`}>{value}</dd>
    </div>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-muted">{label}</span>
      <span className="font-medium text-ink tabular-nums">{value}</span>
    </div>
  )
}
