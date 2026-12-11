import { Link } from 'react-router-dom'

const cols = [
  {
    title: 'SHOP',
    links: [
      { label: 'Custom Cakes', to: '/custom-cake' },
      { label: 'Wedding Cakes', to: '/products' },
      { label: 'Birthday Cakes', to: '/products' },
    ],
  },
  {
    title: 'COMPANY',
    links: [
      { label: 'Our Story', to: '/#craft' },
      { label: 'Gallery', to: '/#creations' },
      { label: 'Reviews', to: '/#reviews' },
    ],
  },
  {
    title: 'VISIT',
    links: [
      { label: 'hello@sugarloom.com', href: 'mailto:hello@sugarloom.com' },
      { label: '+91 98765 43210', href: 'tel:+919876543210' },
      { label: 'Chennai, India', href: '#' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-cream border-t border-line">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-20 py-10">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-[280px]">
            <Link to="/" className="inline-flex items-center gap-2">
              <span className="font-serif text-[28px] leading-none text-ink">Sugarloom</span>
            </Link>
            <p className="mt-3 text-[14px] leading-6 text-muted">
              Custom cakes for life&apos;s sweetest moments.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:gap-16">
            {cols.map((col) => (
              <div key={col.title}>
                <p className="text-[11px] font-semibold tracking-[0.12em] text-muted">{col.title}</p>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {l.to ? (
                        l.to.startsWith('/#') ? (
                          <a href={l.to.replace('/', '')} className="text-[14px] text-ink/80 hover:text-rose transition-colors">
                            {l.label}
                          </a>
                        ) : (
                          <Link to={l.to} className="text-[14px] text-ink/80 hover:text-rose transition-colors">
                            {l.label}
                          </Link>
                        )
                      ) : (
                        <a href={l.href} className="text-[14px] text-ink/80 hover:text-rose transition-colors">
                          {l.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-line2 pt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-soft">© 2026 Sugarloom. All rights reserved.</p>
          <div className="flex items-center gap-5 text-[13px] text-muted">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-ink transition-colors">Instagram</a>
            <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="hover:text-ink transition-colors">Pinterest</a>
            <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="hover:text-ink transition-colors">WhatsApp</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
