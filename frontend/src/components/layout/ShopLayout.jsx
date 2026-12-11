import ShopNav from './ShopNav'
import ShopTabs from './ShopTabs'

export default function ShopLayout({ children }) {
  return (
    <div className="min-h-screen bg-white text-ink">
      <ShopNav />
      <ShopTabs />
      {children}
    </div>
  )
}
