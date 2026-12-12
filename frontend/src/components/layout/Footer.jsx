import { Link } from 'react-router-dom'

const cols = [
  {
    title: 'SHOP',
    links: [
      { label: 'Custom Cakes', to: '/custom-cake' },
      { label: 'All Products', to: '/products' },
      { label: 'My Cart', to: '/cart' },
    ],
  },
  {
    title: 'COMPANY',
    links: [
      { label: 'Our Story', to: '/#craft' },
      { label: 'Creations', to: '/#creations' },
      { label: 'Reviews', to: '/#reviews' },
    ],
  },
  {
    title: 'SUPPORT',
    links: [
      { label: 'Help Center', to: '/help' },
      { label: 'hello@sugarloom.com', href: 'mailto:hello@sugarloom.com' },
      { label: '+91 98765 43210', href: 'tel:+919876543210' },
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
            <p className="mt-4 text-[13px] leading-6 text-soft">Chennai, India · Delivery across the city</p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:gap-16">
            {cols.map((col) => (
              <div key={col.title}>
                <p className="text-[11px] font-semibold tracking-[0.12em] text-muted">{col.title}</p>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {l.href ? (
                        <a href={l.href} className="text-[14px] text-ink/80 hover:text-rose transition-colors">
                          {l.label}
                        </a>
                      ) : l.to.startsWith('/#') ? (
                        <Link to={l.to} className="text-[14px] text-ink/80 hover:text-rose transition-colors">
                          {l.label}
                        </Link>
                      ) : (
                        <Link to={l.to} className="text-[14px] text-ink/80 hover:text-rose transition-colors">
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

        <div className="mt-10 border-t border-line2 pt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-soft">© {new Date().getFullYear()} Sugarloom. All rights reserved.</p>
          <div className="flex items-center gap-5 text-[13px] text-muted">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="hover:text-ink transition-colors">Instagram</a>
            <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer" className="hover:text-ink transition-colors">Pinterest</a>
            <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="hover:text-ink transition-colors">WhatsApp</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
