import { NavLink } from 'react-router-dom'

const tabs = [
  { label: 'Products', to: '/products' },
  { label: 'Custom Cake', to: '/custom-cake' },
  { label: 'Cart', to: '/cart' },
  { label: 'My Orders', to: '/orders' },
  { label: 'Help', to: '/help' },
]

export default function ShopTabs() {
  return (
    <div className="border-b border-line bg-white">
      <nav aria-label="Shop sections" className="mx-auto flex max-w-[1440px] gap-2 overflow-x-auto px-5 sm:px-8 lg:px-10">
        {tabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            className={({ isActive }) =>
              `whitespace-nowrap border-b-2 px-4 py-4 text-[14px] font-medium transition-colors ${
                isActive
                  ? 'border-rose text-rose bg-blush/40'
                  : 'border-transparent text-muted hover:text-ink'
              }`
            }
          >
            {tab.label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
