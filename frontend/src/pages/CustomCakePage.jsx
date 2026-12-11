import { useMemo, useState } from 'react'
import ShopLayout from '../components/layout/ShopLayout'
import heroCake from '../assets/images/hero-cake.png'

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
  const [added, setAdded] = useState(false)

  const toggleMulti = (list, setList, value) => {
    setList((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]))
  }

  const total = useMemo(() => {
    let t = size.price
    if (selectedToppings.length > 2) t += (selectedToppings.length - 2) * 80
    if (frosting === 'Fondant') t += 250
    if (diet.includes('Gluten-free')) t += 150
    if (diet.includes('Vegan')) t += 150
    return t
  }, [size, selectedToppings, frosting, diet])

  const handlePhoto = (e) => {
    const file = e.target.files?.[0]
    if (file) setPhotoName(file.name)
  }

  const handleAdd = () => {
    setAdded(true)
    window.setTimeout(() => setAdded(false), 2200)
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
          {/* Builder */}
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
                    <p className="mt-3 text-[14px] font-medium text-ink">₹{s.price.toLocaleString('en-IN')}</p>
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
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-full border-2 transition-all ${
                        color.name === c.name ? 'border-rose scale-105' : 'border-transparent group-hover:border-line2'
                      }`}
                    >
                      <span className="h-9 w-9 rounded-full border border-black/5" style={{ backgroundColor: c.value }} />
                    </span>
                    <span className={`text-[11px] ${color.name === c.name ? 'text-ink font-medium' : 'text-muted'}`}>{c.name}</span>
                  </button>
                ))}
              </div>
            </SectionCard>

            <SectionCard step="4" title="Toppings & Decorations" subtitle="Add the finishing touches (select multiple).">
              <div className="flex flex-wrap gap-3">
                {toppings.map((t) => (
                  <OptionChip key={t} active={selectedToppings.includes(t)} onClick={() => toggleMulti(selectedToppings, setSelectedToppings, t)}>
                    {t}
                  </OptionChip>
                ))}
              </div>
            </SectionCard>

            <SectionCard step="5" title="Message & Reference Photo" subtitle="Add a cake message or upload a reference photo.">
              <label className="block">
                <span className="text-[14px] font-medium text-ink">Cake message</span>
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="e.g. Happy Birthday!"
                  className="input-field mt-2"
                  maxLength={60}
                />
              </label>
              <div className="mt-5">
                <p className="text-[14px] font-medium text-ink mb-2">Reference photo (optional)</p>
                <label className="flex cursor-pointer items-center gap-4 rounded-[8px] border border-dashed border-line2 bg-paper px-5 py-5 hover:border-rose/50 transition-colors">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white border border-line text-[20px] text-muted">+</span>
                  <span className="min-w-0">
                    <span className="block text-[14px] font-medium text-ink">
                      {photoName || 'Upload reference photo (optional)'}
                    </span>
                    <span className="block text-[13px] text-muted mt-0.5">PNG, JPG up to 10MB</span>
                  </span>
                  <input type="file" accept="image/png,image/jpeg" className="hidden" onChange={handlePhoto} />
                </label>
              </div>
            </SectionCard>

            <div className="flex items-center justify-between gap-4 pt-2">
              <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="btn-secondary !px-6">
                Back to top
              </button>
              <button type="button" onClick={handleAdd} className="btn-primary">
                {added ? 'Added to cart!' : 'Add custom cake to cart'}
              </button>
            </div>
          </div>

          {/* Summary */}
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
            </dl>
            <div className="my-5 border-t border-line" />
            <div className="flex items-end justify-between gap-4">
              <span className="text-[15px] font-medium text-ink">Estimated total</span>
              <span className="font-serif text-[28px] text-ink">₹{total.toLocaleString('en-IN')}</span>
            </div>
            <p className="mt-3 text-[12px] leading-[1.7] text-muted">
              Final price may vary based on design complexity.
            </p>
            <button type="button" onClick={handleAdd} className="btn-primary w-full mt-5">
              {added ? 'Added to cart!' : 'Add to cart'}
            </button>
            <button
              type="button"
              onClick={() => window.alert('Design saved! (Demo)')}
              className="mt-3 inline-flex w-full items-center justify-center rounded-[6px] border border-line2 bg-white px-6 py-3.5 text-[14px] font-medium text-ink hover:bg-cream transition-colors"
            >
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
