import { Link } from 'react-router-dom'
import ShopLayout from '../components/layout/ShopLayout'
import { useStore } from '../context/StoreContext'

export default function AccountPage() {
  const { state, signIn, signOut } = useStore()
  const user = state.user
  const wishlistCount = Object.keys(state.wishlist || {}).length

  return (
    <ShopLayout>
      <div className="mx-auto max-w-[1100px] px-5 py-10 sm:px-8 lg:px-10">
        <h1 className="font-serif text-[40px] text-ink">Account</h1>
        <p className="mt-3 text-[15px] text-muted">Demo account area (no real authentication). Use this to navigate orders and saved items.</p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-[10px] border border-line bg-white p-6">
            <h2 className="font-serif text-[26px] text-ink">Profile</h2>
            <p className="mt-4 text-[15px] text-ink"><span className="text-muted">Name:</span> {user?.name || 'Guest'}</p>
            <p className="mt-2 text-[15px] text-ink"><span className="text-muted">Status:</span> {user?.signedIn ? 'Signed in (demo)' : 'Signed out'}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {user?.signedIn ? (
                <button onClick={signOut} className="btn-secondary !px-5 !py-3">Sign out</button>
              ) : (
                <button onClick={signIn} className="btn-primary !px-5 !py-3">Sign in (demo)</button>
              )}
              <Link to="/orders" className="btn-secondary !px-5 !py-3">View orders</Link>
            </div>
          </div>

          <div className="rounded-[10px] border border-line bg-white p-6">
            <h2 className="font-serif text-[26px] text-ink">Saved items</h2>
            <p className="mt-4 text-[15px] text-muted">Wishlist items: <span className="font-medium text-ink">{wishlistCount}</span></p>
            <p className="mt-2 text-[15px] text-muted">Cart items: <span className="font-medium text-ink">{state.cart.reduce((s, i) => s + i.qty, 0)}</span></p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/products" className="btn-primary !px-5 !py-3">Browse products</Link>
              <Link to="/cart" className="btn-secondary !px-5 !py-3">Open cart</Link>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-[10px] border border-[#F0E3D9] bg-[#FFF9F5] p-6">
          <h3 className="text-[16px] font-semibold text-ink">Demo note</h3>
          <p className="mt-2 text-[14px] leading-[1.8] text-muted">
            Real authentication, addresses, and payments will be connected when the backend is added. For now, account actions are stored locally in your browser.
          </p>
        </div>
      </div>
    </ShopLayout>
  )
}
