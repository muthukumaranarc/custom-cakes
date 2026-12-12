import { Link } from 'react-router-dom'
import ShopLayout from '../components/layout/ShopLayout'
import { useStore } from '../context/StoreContext'

export default function AccountPage() {
  const { state, signIn, signOut, resetDemoData } = useStore()
  const user = state.user
  const wishlistCount = Object.keys(state.wishlist || {}).length

  return (
    <ShopLayout>
      <section className="border-b border-line bg-linen/60">
        <div className="container-site py-10 sm:py-12">
          <p className="section-kicker">Guest Profile</p>
          <h1 className="mt-2 font-serif text-[38px] leading-[1.08] tracking-[-0.02em] text-ink sm:text-[46px]">
            Account &amp; Saved Cakes
          </h1>
          <p className="mt-3 text-[15px] text-cocoa">
            Manage your saved designs, bag, and recent orders in this preview storefront.
          </p>
        </div>
      </section>

      <div className="container-site max-w-[1120px] py-10 sm:py-12">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[20px] border border-line bg-white p-7 shadow-soft">
            <h2 className="font-serif text-[26px] text-ink">Profile</h2>
            <p className="mt-4 text-[15px] text-ink">
              <span className="text-muted">Name:</span> {user?.name || 'Guest'}
            </p>
            <p className="mt-2 text-[15px] text-ink">
              <span className="text-muted">Status:</span> {user?.signedIn ? 'Signed in' : 'Signed out'}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {user?.signedIn ? (
                <button type="button" onClick={signOut} className="btn-secondary !px-5 !py-2.5">
                  Sign out
                </button>
              ) : (
                <button type="button" onClick={signIn} className="btn-primary !px-5 !py-2.5">
                  Sign in
                </button>
              )}
              <Link to="/orders" className="btn-secondary !px-5 !py-2.5">
                View Orders
              </Link>
            </div>
          </div>

          <div className="rounded-[20px] border border-line bg-white p-7 shadow-soft">
            <h2 className="font-serif text-[26px] text-ink">Saved Items</h2>
            <p className="mt-4 text-[15px] text-cocoa">
              Wishlist cakes: <span className="font-semibold text-ink tabular-nums">{wishlistCount}</span>
            </p>
            <p className="mt-2 text-[15px] text-cocoa">
              Items in bag:{' '}
              <span className="font-semibold text-ink tabular-nums">
                {state.cart.reduce((s, i) => s + i.qty, 0)}
              </span>
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/products" className="btn-primary !px-5 !py-2.5">
                Browse Menu
              </Link>
              <Link to="/cart" className="btn-secondary !px-5 !py-2.5">
                Open Bag
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 rounded-[20px] border border-line bg-linen/70 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-[15px] font-semibold text-ink">Preview Storefront Storage</h3>
            <p className="mt-1 text-[13px] leading-[1.7] text-cocoa">
              Your bag, wishlist, custom drafts, and sample orders are saved locally in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={resetDemoData}
            className="btn-secondary shrink-0 !px-5 !py-2.5 !text-[13px]"
          >
            Reset preview data
          </button>
        </div>
      </div>
    </ShopLayout>
  )
}
