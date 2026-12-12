import { Link } from 'react-router-dom'

const cols = [
  {
    title: 'ATELIER',
    links: [
      { label: 'Signature Cakes', to: '/products' },
      { label: 'Custom Cake Studio', to: '/custom-cake' },
      { label: 'My Bag', to: '/cart' },
      { label: 'Track Orders', to: '/orders' },
    ],
  },
  {
    title: 'THE BAKERY',
    links: [
      { label: 'Our Craft', to: '/#craft' },
      { label: 'Past Creations', to: '/#creations' },
      { label: 'Client Stories', to: '/#reviews' },
      { label: 'Share Feedback', to: '/feedback' },
    ],
  },
  {
    title: 'CONCIERGE',
    links: [
      { label: 'Help & FAQs', to: '/help' },
      { label: 'hello@sugarloom.com', href: 'mailto:hello@sugarloom.com' },
      { label: '+91 98765 43210', href: 'tel:+919876543210' },
      { label: 'WhatsApp Studio', href: 'https://wa.me/919876543210' },
    ],
  },
]

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink text-ivory">
      <div className="container-site py-14 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div className="max-w-[320px]">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-rose text-ivory">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9" strokeLinecap="round" />
                </svg>
              </span>
              <span className="font-serif text-[28px] leading-none text-ivory">Sugarloom</span>
            </Link>
            <p className="mt-4 text-[14px] leading-[1.8] text-ivory/70">
              Small-batch patisserie &amp; bespoke celebration cakes baked fresh from scratch in Anna Nagar, Chennai.
            </p>
            <p className="mt-4 text-[13px] text-champagne">
              Tue–Sun · 9:00 AM – 8:00 PM · Chilled city delivery
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {cols.map((col) => (
              <div key={col.title}>
                <p className="text-[11px] font-semibold tracking-[0.16em] text-ivory/50">{col.title}</p>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {l.href ? (
                        <a
                          href={l.href}
                          target={l.href.startsWith('http') ? '_blank' : undefined}
                          rel={l.href.startsWith('http') ? 'noreferrer' : undefined}
                          className="text-[14px] text-ivory/80 transition-colors hover:text-peach"
                        >
                          {l.label}
                        </a>
                      ) : (
                        <Link to={l.to} className="text-[14px] text-ivory/80 transition-colors hover:text-peach">
                          {l.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-ivory/50">
            © {CURRENT_YEAR} Sugarloom Patisserie. Handcrafted in Chennai.
          </p>
          <div className="flex items-center gap-6 text-[13px] text-ivory/65">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="transition-colors hover:text-ivory">
              Instagram
            </a>
            <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer" className="transition-colors hover:text-ivory">
              Pinterest
            </a>
            <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="transition-colors hover:text-ivory">
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
