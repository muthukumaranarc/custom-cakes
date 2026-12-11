import { Link } from 'react-router-dom'
import { useState } from 'react'
import LandingNav from '../components/layout/LandingNav'
import Footer from '../components/layout/Footer'
import heroCake from '../assets/images/hero-cake.png'
import berry from '../assets/images/berry-bliss.png'
import floral from '../assets/images/floral-promise.png'
import midnight from '../assets/images/midnight-chocolate.png'

const marqueeItems = [
  'BESPOKE CAKES',
  'HANDCRAFTED WITH LOVE',
  'MADE FOR YOUR MOMENTS',
  'PURE INGREDIENTS',
  'DESIGNED TO DELIGHT',
]

const values = [
  {
    no: '01',
    title: 'Premium Ingredients',
    text: 'We bake with real butter, fresh fruit, fine chocolate, and zero shortcuts. The difference is in every bite.',
  },
  {
    no: '02',
    title: 'Designed Around You',
    text: 'From sketch to centerpiece, each cake is custom-designed to match your story, theme, and taste.',
  },
  {
    no: '03',
    title: 'Handcrafted Artistry',
    text: 'Our cake artists sculpt delicate details by hand, turning your vision into an edible work of art.',
  },
]

const creations = [
  { name: 'Berry Bliss Birthday', tag: 'Birthday', image: berry },
  { name: 'The Floral Promise', tag: 'Wedding', image: floral },
  { name: 'Midnight Chocolate', tag: 'Celebration', image: midnight },
]

const steps = [
  { no: '01', title: 'Share your vision', text: 'Tell us the occasion, flavors, and style you love.' },
  { no: '02', title: 'We design it', text: 'We sketch a custom concept tailored to your moment.' },
  { no: '03', title: 'Baked fresh', text: 'Handcrafted from scratch with premium ingredients.' },
  { no: '04', title: 'Delivered with care', text: 'Arrives beautiful, on time, ready to wow.' },
]

const reviews = [
  {
    quote:
      '"The cake was the highlight of our wedding. Not only was it breathtakingly beautiful, but every guest asked where it was from. Truly unforgettable."',
    initials: 'AR',
    name: 'Aanya R.',
    meta: 'Wedding cake',
  },
  {
    quote:
      '"I shared a rough idea and they turned it into something beyond my imagination. You can taste the quality in every layer. We will be back for every celebration!"',
    initials: 'DM',
    name: 'Daniel M.',
    meta: 'Birthday cake',
  },
  {
    quote:
      '"From ordering to delivery, everything was seamless. The design was perfect and it tasted even better than it looked. 10/10 recommend Sugarloom."',
    initials: 'PS',
    name: 'Priya S.',
    meta: 'Anniversary cake',
  },
]

const occasions = ['Weddings', 'Birthdays', 'Anniversaries', 'Baby Showers', 'Corporate', 'Custom Themes']

function Stars() {
  return <span className="text-gold tracking-[2px] text-[16px]" aria-label="5 out of 5 stars">★★★★★</span>
}

export default function LandingPage() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const onSubscribe = (e) => {
    e.preventDefault()
    if (email.trim()) {
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <div className="min-h-screen bg-white text-ink">
      <LandingNav />

      {/* Hero */}
      <section className="bg-cream overflow-hidden">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:px-20 lg:gap-0">
          <div className="py-14 lg:py-[100px] lg:pr-10">
            <p className="section-kicker mb-6 flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-rose" />
              HANDCRAFTED CUSTOM CAKES
            </p>
            <h1 className="font-serif text-[48px] leading-[1.06] tracking-[-0.02em] text-ink sm:text-[60px] lg:text-[72px]">
              Cakes made
              <br />
              for <span className="italic text-rose">your</span> moments.
            </h1>
            <p className="mt-7 max-w-[520px] text-[17px] leading-[1.8] text-muted sm:text-[18px]">
              From birthdays to weddings, we craft beautiful, delicious custom cakes that make every
              celebration unforgettable.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/products" className="btn-primary">
                Order Now
              </Link>
              <Link to="/custom-cake" className="btn-secondary">
                Create Custom Cake
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-8 sm:gap-10 border-t border-line2 pt-8">
              <div>
                <p className="font-serif text-[28px] leading-none text-ink">500+</p>
                <p className="mt-2 text-[13px] text-muted">Custom cakes made</p>
              </div>
              <div className="hidden sm:block w-px bg-line2 self-stretch" aria-hidden="true" />
              <div>
                <p className="font-serif text-[28px] leading-none text-ink">4.9/5</p>
                <p className="mt-2 text-[13px] text-muted">Customer rating</p>
              </div>
              <div className="hidden sm:block w-px bg-line2 self-stretch" aria-hidden="true" />
              <div>
                <p className="font-serif text-[28px] leading-none text-ink">24h</p>
                <p className="mt-2 text-[13px] text-muted">Fresh delivery</p>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-2">
                {['#E8CFC8', '#D9C2B8', '#EBDDD6'].map((c, i) => (
                  <span
                    key={i}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-cream text-[10px] font-semibold text-ink/60"
                    style={{ backgroundColor: c }}
                  >
                    {['A', 'M', 'S'][i]}
                  </span>
                ))}
              </div>
              <p className="text-[13px] text-muted">Loved by 1,000+ happy customers</p>
            </div>
          </div>

          <div className="relative flex items-end justify-center pb-0 lg:min-h-[760px]">
            <div className="absolute top-10 left-1/2 h-[320px] w-[320px] -translate-x-1/2 rounded-full bg-sand/70 sm:h-[460px] sm:w-[460px] lg:top-[80px] lg:h-[600px] lg:w-[600px]" />
            <div className="absolute top-24 right-10 hidden h-24 w-24 rounded-full bg-rose/10 lg:block" />
            <img
              src={heroCake}
              alt="Beautiful custom celebration cake with berries and flowers"
              className="relative z-10 w-full max-w-[540px] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.10)]"
            />
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="border-y border-line bg-white py-5 overflow-hidden" aria-hidden="true">
        <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center gap-10">
              <span className="text-[13px] font-semibold tracking-[0.16em] text-muted">{item}</span>
              <span className="font-serif text-[18px] text-rose">*</span>
            </span>
          ))}
        </div>
      </div>

      {/* Our Craft */}
      <section id="craft" className="bg-[#FBFAF9] py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-20">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div className="max-w-[620px]">
              <p className="section-kicker">OUR CRAFT</p>
              <h2 className="section-title mt-4">
                Quality you can taste.
                <br />
                Creativity you can see.
              </h2>
            </div>
            <div className="lg:max-w-[420px] lg:justify-self-end">
              <p className="text-[16px] leading-[1.85] text-muted">
                Every Sugarloom cake is a balance of premium ingredients, thoughtful design, and artisan
                technique &mdash; made from scratch for your one-of-a-kind celebration.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {values.map((v) => (
              <div
                key={v.no}
                className="rounded-[10px] border border-line bg-white p-8 transition-shadow hover:shadow-soft"
              >
                <div className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-blush text-[14px] font-semibold text-rose">
                  {v.no}
                </div>
                <h3 className="mt-6 font-serif text-[28px] leading-[1.2] text-ink">{v.title}</h3>
                <p className="mt-4 text-[15px] leading-[1.85] text-muted">{v.text}</p>
                <Link
                  to="/help"
                  className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-ink hover:text-rose transition-colors"
                >
                  Learn more <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Creations */}
      <section id="creations" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-kicker">PAST CREATIONS</p>
              <h2 className="section-title mt-4">A glimpse of our sweet work.</h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-[15px] font-medium text-ink hover:text-rose transition-colors"
            >
              See all creations <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {creations.map((c) => (
              <article key={c.name} className="group">
                <div className="relative overflow-hidden rounded-[4px] bg-paper aspect-[41/52]">
                  <img
                    src={c.image}
                    alt={c.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <span className="absolute left-4 top-4 rounded-[4px] bg-white/95 px-3 py-2 text-[12px] font-medium text-ink shadow-soft">
                    {c.tag}
                  </span>
                </div>
                <div className="pt-4">
                  <h3 className="font-serif text-[24px] leading-[1.2] text-ink">{c.name}</h3>
                  <p className="mt-2 text-[14px] text-muted">Custom designed &bull; Made to order</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process Strip */}
      <section className="bg-cream border-y border-line py-14">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-20">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <p className="text-[12px] font-semibold tracking-[0.12em] text-muted">FROM IDEA TO CENTERPIECE</p>
            <p className="text-[14px] text-muted">A simple, delightful process</p>
          </div>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
            {steps.map((s, i) => (
              <div key={s.no} className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-rose/40 bg-white text-[13px] font-semibold text-rose">
                  {s.no}
                </div>
                <div>
                  <p className="text-[16px] font-semibold text-ink">
                    {s.title}
                  </p>
                  <p className="mt-2 text-[14px] leading-[1.7] text-muted max-w-[240px]">{s.text}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden xl:block flex-1 self-center border-t border-dashed border-rose/30 ml-2" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-20">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[700px]">
              <p className="section-kicker">REVIEWS &amp; FEEDBACK</p>
              <h2 className="section-title mt-4">Loved by people who love to celebrate.</h2>
            </div>
            <div className="lg:text-right">
              <p className="font-serif text-[40px] leading-none text-ink">4.9 / 5.0</p>
              <div className="mt-2"><Stars /></div>
              <p className="mt-2 text-[14px] text-muted">Based on 200+ happy customers</p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {reviews.map((r) => (
              <div key={r.name} className="rounded-[10px] border border-line bg-[#FCFBFA] p-8">
                <Stars />
                <p className="mt-5 text-[16px] leading-[1.85] text-ink/85">{r.quote}</p>
                <div className="mt-8 flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-sand text-[13px] font-semibold text-ink/70">
                    {r.initials}
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-ink">{r.name}</p>
                    <p className="text-[13px] text-muted">{r.meta}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Occasions + Newsletter */}
      <section className="bg-[#FBFAF9] border-y border-line py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:px-20 lg:gap-16 items-start">
          <div>
            <p className="section-kicker">MADE FOR EVERY MOMENT</p>
            <h2 className="section-title mt-5 max-w-[560px]">Whatever you celebrate, we make it sweeter.</h2>
            <p className="mt-6 max-w-[520px] text-[16px] leading-[1.85] text-muted">
              Birthdays, weddings, anniversaries, baby showers, corporate events &mdash; or just because.
              Your cake, your way.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {occasions.map((o) => (
                <Link
                  key={o}
                  to="/products"
                  className="rounded-full border border-line2 bg-white px-5 py-2.5 text-[14px] text-ink hover:border-rose hover:text-rose transition-colors"
                >
                  {o}
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-[10px] border border-line bg-white p-8 sm:p-10">
            <p className="section-kicker">GET SWEET INSPIRATION</p>
            <h3 className="mt-4 font-serif text-[34px] leading-[1.2] text-ink">
              A little sweetness in your inbox.
            </h3>
            <p className="mt-4 text-[16px] leading-[1.8] text-muted">
              Get new designs, seasonal flavors, and special offers. No spam, just cake.
            </p>
            <form className="mt-7 flex flex-col gap-3 sm:flex-row" onSubmit={onSubscribe}>
              <label className="sr-only" htmlFor="newsletter-email">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="input-field sm:flex-1"
                required
              />
              <button type="submit" className="btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </form>
            <p className="mt-4 text-[13px] text-soft">
              {subscribed ? 'Thanks for subscribing! We’ll be in touch soon.' : 'Join 1,000+ cake lovers. Unsubscribe anytime.'}
            </p>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-ink text-white py-20 lg:py-24">
        <div className="mx-auto max-w-[900px] px-5 text-center">
          <p className="text-[12px] font-semibold tracking-[0.16em] text-rose/90 uppercase">Ready to celebrate?</p>
          <h2 className="mt-5 font-serif text-[42px] leading-[1.15] tracking-[-0.01em] sm:text-[56px]">
            Let us bake your <span className="italic text-peach">dream cake.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[700px] text-[17px] leading-[1.8] text-white/75">
            Share your idea and we will bring it to life &mdash; beautifully crafted, freshly baked, and made
            just for you.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link to="/custom-cake" className="btn-primary !bg-rose !text-white min-w-[200px]">
              Start Your Order
            </Link>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-[6px] border border-white/35 px-8 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-white/10 min-w-[180px]"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
