import { Link } from 'react-router-dom'
import { useState } from 'react'
import LandingNav from '../components/layout/LandingNav'
import Footer from '../components/layout/Footer'
import heroCake from '../assets/images/hero-cake.png'
import berry from '../assets/images/berry-bliss.png'
import floral from '../assets/images/floral-promise.png'
import midnight from '../assets/images/midnight-chocolate.png'
import { useStore } from '../context/StoreContext'

const craftPillars = [
  {
    roman: 'I',
    eyebrow: 'Pure Ingredients',
    title: 'Cultured butter, single-origin cocoa & seasonal fruit',
    text: 'Every sponge is baked to order in small batches using real Madagascar vanilla, Belgian couverture chocolate, and zero premixes.',
    to: '/products',
    cta: 'Explore signature cakes',
  },
  {
    roman: 'II',
    eyebrow: 'Tailored To You',
    title: 'Sketched around your table, palette, and palate',
    text: 'From intimate dinner silhouettes to multi-tier wedding centerpieces, dial in flavors, fillings, and eggless recipes in our studio.',
    to: '/custom-cake',
    cta: 'Open custom studio',
  },
  {
    roman: 'III',
    eyebrow: 'Atelier Finish',
    title: 'Hand-piped botanicals and delicate edible gold',
    text: 'Our pastry artists sculpt each petal, ganache drip, and hand-lettered inscription on the morning of your celebration.',
    to: '/#creations',
    cta: 'View past commissions',
  },
]

const creations = [
  {
    name: 'Berry Bliss Birthday',
    tag: 'Birthday',
    notes: 'Vanilla bean sponge · Mascarpone cream · Compote berries',
    priceFrom: 'From ₹1,199',
    image: berry,
    to: '/products?q=Birthday',
  },
  {
    name: 'The Floral Promise',
    tag: 'Wedding',
    notes: 'Two-tier ivory buttercream · Organic garden blooms',
    priceFrom: 'From ₹2,999',
    image: floral,
    to: '/products?q=Wedding',
  },
  {
    name: 'Midnight Chocolate',
    tag: 'Celebration',
    notes: '70% Belgian truffle ganache · Hazelnut praline crunch',
    priceFrom: 'From ₹1,499',
    image: midnight,
    to: '/products?q=Chocolate',
  },
]

const steps = [
  {
    no: '01',
    title: 'Compose your cake',
    text: 'Pick your silhouette, serving weight, sponge, and frosting palette in our live studio.',
  },
  {
    no: '02',
    title: 'Chef confirmation',
    text: 'Our studio reviews your inscription, dietary notes, and reference photo within 2 hours.',
  },
  {
    no: '03',
    title: 'Baked that morning',
    text: 'Slow-baked from scratch with fresh cream, seasonal compotes, and hand-piped details.',
  },
  {
    no: '04',
    title: 'Chilled to your door',
    text: 'Delivered temperature-controlled across Chennai in our signature keepsake box.',
  },
]

const reviews = [
  {
    quote:
      'The three-tier floral cake was the quiet centerpiece of our reception. Guests kept asking who made it—light sponge, never overly sweet.',
    name: 'Aanya Raghavan',
    meta: 'Wedding Tiered Cake · Adyar',
  },
  {
    quote:
      'I shared a colour swatch and rough sketch, and Sugarloom turned it into an heirloom birthday cake. Every layer tasted genuinely homemade.',
    name: 'Daniel Menon',
    meta: 'Custom Birthday Cake · Anna Nagar',
  },
  {
    quote:
      'Ordered an eggless anniversary cake with 24 hours notice. Arrived chilled, pristine, and boxed like a luxury gift.',
    name: 'Priya Sundaram',
    meta: 'Anniversary Edition · Besant Nagar',
  },
]

const occasionPills = [
  { label: 'Weddings', query: 'Wedding' },
  { label: 'Birthdays', query: 'Birthday' },
  { label: 'Anniversaries', query: 'Anniversary' },
  { label: 'Kids Parties', query: 'Kids' },
  { label: 'Eggless Menu', query: 'Eggless' },
]

export default function LandingPage() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const { subscribeNewsletter } = useStore()

  const onSubscribe = (e) => {
    e.preventDefault()
    const value = email.trim()
    if (!value) return
    subscribeNewsletter(value)
    setSubscribed(true)
    setEmail('')
  }

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <LandingNav />

      {/* Editorial Hero */}
      <section className="relative overflow-hidden bg-ivory">
        <div className="container-site py-8 sm:py-12 lg:py-16">
          <div className="grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
            <div className="animate-fade-up">
              <p className="section-kicker flex items-center gap-3">
                <span className="inline-block h-px w-7 bg-rose" aria-hidden="true" />
                Chennai Artisanal Patisserie
              </p>

              <h1 className="mt-4 font-serif text-[42px] font-normal leading-[1.04] tracking-[-0.025em] text-ink sm:text-[56px] lg:text-[68px]">
                Cakes crafted for{' '}
                <span className="italic text-rose">your</span> table.
              </h1>

              <p className="mt-4 max-w-[500px] text-[15px] leading-[1.75] text-cocoa sm:mt-6 sm:text-[17px]">
                Small-batch celebration cakes baked from scratch with cultured butter, seasonal fruit, and delicate hand-piped florals.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
                <Link to="/products" className="btn-primary">
                  Shop Signature Cakes
                </Link>
                <Link to="/custom-cake" className="btn-secondary">
                  Design Custom Cake
                </Link>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5 text-[13px] text-cocoa sm:mt-10 sm:pt-6">
                <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                  <span className="text-gold" aria-hidden="true">★</span>
                  <span className="tabular-nums">4.9</span> across 240+ celebrations
                </span>
                <span className="text-line2" aria-hidden="true">·</span>
                <span>100% Eggless options</span>
                <span className="text-line2" aria-hidden="true">·</span>
                <span>Chilled city delivery</span>
              </div>
            </div>

            {/* Arch-framed Editorial Photography */}
            <div className="relative mx-auto w-full max-w-[460px] lg:max-w-[500px]">
              <div className="relative overflow-hidden rounded-t-[240px] rounded-b-[22px] border border-line bg-linen shadow-editorial aspect-[4/4.5] sm:aspect-[4/4.7]">
                <img
                  src={heroCake}
                  alt="Three-tier ivory buttercream wedding cake adorned with blush garden roses and gold leaf"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  loading="eager"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/45 via-ink/10 to-transparent" />
                <Link
                  to="/custom-cake"
                  className="group absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-[14px] border border-white/25 bg-ivory/92 px-4 py-3 backdrop-blur-md transition-all hover:bg-white"
                >
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-rose">
                      Atelier Signature
                    </p>
                    <p className="font-serif text-[16px] text-ink">
                      The Ivory Rose Three-Tier
                    </p>
                  </div>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-[13px] text-ivory transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Collection Ribbon */}
      <div className="border-y border-line bg-linen/70">
        <div className="container-site flex flex-wrap items-center justify-between gap-4 py-4">
          <p className="text-[12px] font-medium tracking-[0.14em] uppercase text-cocoa">
            Baked to order in Chennai
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {occasionPills.map((item) => (
              <Link
                key={item.label}
                to={`/products?q=${encodeURIComponent(item.query)}`}
                className="rounded-full border border-line2 bg-ivory px-3.5 py-1.5 text-[12px] font-medium text-ink transition-colors hover:border-rose hover:text-rose"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Our Craft */}
      <section id="craft" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-site">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="section-kicker">Our Craft</p>
              <h2 className="section-title mt-3">
                Quality you taste.
                <br />
                Detail you remember.
              </h2>
            </div>
            <p className="text-[15px] leading-[1.8] text-cocoa lg:justify-self-end lg:max-w-[400px]">
              Every cake starts the morning before your gathering—real dairy cream, slow-simmered fruit compotes, and balanced sweetness.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {craftPillars.map((v) => (
              <div
                key={v.roman}
                className="flex flex-col justify-between rounded-[18px] border border-line bg-ivory/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-ivory hover:shadow-card"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-line pb-4">
                    <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-rose">
                      {v.eyebrow}
                    </span>
                    <span className="font-serif italic text-[20px] text-champagne">{v.roman}</span>
                  </div>
                  <h3 className="mt-6 font-serif text-[25px] leading-[1.2] text-ink">{v.title}</h3>
                  <p className="mt-3.5 text-[14px] leading-[1.8] text-cocoa">{v.text}</p>
                </div>

                <Link
                  to={v.to}
                  className="mt-8 inline-flex items-center gap-2 text-[14px] font-semibold text-ink transition-colors hover:text-rose"
                >
                  <span>{v.cta}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Creations */}
      <section id="creations" className="bg-ivory py-16 sm:py-20 lg:py-24">
        <div className="container-site">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-kicker">Past Creations</p>
              <h2 className="section-title mt-3">From the pastry bench.</h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-ink transition-colors hover:text-rose"
            >
              Browse full menu <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {creations.map((c) => (
              <Link
                key={c.name}
                to={c.to}
                className="group block rounded-[18px] border border-line bg-white p-3.5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              >
                <div className="relative aspect-[4/4.6] overflow-hidden rounded-[12px] bg-linen">
                  <img
                    src={c.image}
                    alt={c.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-ivory/95 px-3.5 py-1 text-[11px] font-semibold tracking-[0.06em] uppercase text-ink shadow-soft backdrop-blur-sm">
                    {c.tag}
                  </span>
                </div>
                <div className="px-2 pb-2 pt-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-[23px] leading-[1.2] text-ink transition-colors group-hover:text-rose">
                      {c.name}
                    </h3>
                    <span className="shrink-0 text-[13px] font-semibold text-cocoa tabular-nums">
                      {c.priceFrom}
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] leading-[1.6] text-muted">{c.notes}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Atelier Ordering Flow */}
      <section className="border-y border-line bg-linen/75 py-16">
        <div className="container-site">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-kicker">How Bespoke Orders Work</p>
              <h2 className="mt-2 font-serif text-[32px] leading-[1.12] text-ink sm:text-[38px]">
                From your moodboard to centerpiece.
              </h2>
            </div>
            <Link to="/custom-cake" className="btn-secondary !py-2.5 !px-5 self-start md:self-auto">
              Start a Custom Design →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.no} className="rounded-[16px] border border-line bg-white/85 p-6">
                <span className="font-serif italic text-[24px] text-rose">{s.no}</span>
                <h3 className="mt-3 text-[16px] font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.7] text-cocoa">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Notes / Reviews */}
      <section id="reviews" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-site">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="section-kicker">Client Notes</p>
              <h2 className="section-title mt-3">Shared around the table.</h2>
            </div>
            <div className="flex items-center gap-4 rounded-full border border-line bg-ivory px-5 py-3 self-start lg:self-auto">
              <span className="font-serif text-[26px] leading-none text-ink tabular-nums">4.9</span>
              <div className="h-6 w-px bg-line2" aria-hidden="true" />
              <div>
                <p className="text-[13px] tracking-[2px] text-gold" aria-label="5 out of 5 stars">★★★★★</p>
                <p className="text-[12px] text-muted">240+ verified celebrations</p>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {reviews.map((r) => (
              <article key={r.name} className="flex flex-col justify-between rounded-[18px] border border-line bg-ivory/50 p-7">
                <div>
                  <span className="font-serif text-[36px] leading-none text-rose/40" aria-hidden="true">“</span>
                  <p className="mt-1 text-[15px] leading-[1.85] text-ink/90">{r.quote}</p>
                </div>
                <div className="mt-7 border-t border-line pt-4">
                  <p className="text-[14px] font-semibold text-ink">{r.name}</p>
                  <p className="mt-0.5 text-[12px] text-muted">{r.meta}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter + Final Atelier Invitation */}
      <section className="border-t border-line bg-ivory py-16 sm:py-20">
        <div className="container-site">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-[22px] border border-line bg-white p-8 sm:p-10 shadow-soft">
              <p className="section-kicker">Seasonal Tasting Notes</p>
              <h2 className="mt-3 font-serif text-[32px] leading-[1.15] text-ink">
                New menus &amp; festive boxes, first.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.75] text-cocoa">
                Receive limited seasonal drops—Alphonso mango summer tarts, festive hampers, and weekend tasting boxes.
              </p>
              <form className="mt-6 flex flex-col gap-3 sm:flex-row" onSubmit={onSubscribe}>
                <label className="sr-only" htmlFor="newsletter-email">Email address</label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input-field sm:flex-1"
                  required
                />
                <button type="submit" className="btn-primary whitespace-nowrap">
                  Join List
                </button>
              </form>
              <p className="mt-3 text-[12px] text-muted">
                {subscribed
                  ? 'You are on the list — watch your inbox for our next seasonal drop.'
                  : 'Curated seasonal notes only. Unsubscribe anytime.'}
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-[22px] border border-rose/20 bg-blush/85 p-8 sm:p-10">
              <div>
                <p className="section-kicker">Bespoke Studio</p>
                <h2 className="mt-3 font-serif text-[34px] leading-[1.12] text-ink sm:text-[40px]">
                  Planning a milestone celebration?
                </h2>
                <p className="mt-4 max-w-[460px] text-[15px] leading-[1.75] text-cocoa">
                  Build your cake live in our custom studio or message our pastry team directly for multi-tier wedding consultations.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link to="/custom-cake" className="btn-rose">
                  Start Custom Order
                </Link>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  Message on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
