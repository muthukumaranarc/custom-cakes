import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { products as catalog } from '../data/products'

const StoreContext = createContext(null)
const STORAGE_KEY = 'sugarloom_store_v1'

const defaultState = {
  cart: [], // {id, kind:'product'|'custom', productId?, name, price, qty, image, meta}
  wishlist: {}, // productId: true
  orders: [
    {
      id: 'SL-2026-1048',
      placedAt: '2026-04-12',
      deliveredAt: null,
      eta: 'Arriving Tomorrow by 7 PM',
      status: 'out_for_delivery',
      statusIndex: 3,
      customer: { name: 'Muthu Kumaran', phone: '+91 98765 43210' },
      address: {
        line1: '12, Anna Nagar East',
        city: 'Chennai',
        state: 'Tamil Nadu',
        pincode: '600102',
        country: 'India',
      },
      items: [
        {
          name: 'Midnight Chocolate Truffle Cake',
          variant: '1 kg | Eggless | Message: "Happy Birthday!"',
          qty: 1,
          price: 1499,
          mrp: 1899,
          imageKey: 'order-cake',
        },
      ],
      totals: { subtotal: 1499, delivery: 0, discount: 400, gst: 75, grandTotal: 1174 },
      payment: 'UPI',
    },
    {
      id: 'SL-2026-0982',
      placedAt: '2026-03-20',
      deliveredAt: '2026-03-28',
      eta: 'Delivered on 28 March 2026',
      status: 'delivered',
      statusIndex: 4,
      customer: { name: 'Muthu Kumaran', phone: '+91 98765 43210' },
      address: {
        line1: '12, Anna Nagar East',
        city: 'Chennai',
        state: 'Tamil Nadu',
        pincode: '600102',
        country: 'India',
      },
      items: [
        {
          name: 'Classic Vanilla Wedding Cake',
          variant: '2 tier | Custom message',
          qty: 1,
          price: 2999,
          mrp: 3499,
          imageKey: 'product-2',
        },
      ],
      totals: { subtotal: 2999, delivery: 0, discount: 500, gst: 125, grandTotal: 2624 },
      payment: 'UPI',
    },
  ],
  feedback: [],
  newsletter: [],
  user: { name: 'Muthu Kumaran', signedIn: true },
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState
    const parsed = JSON.parse(raw)
    return {
      ...defaultState,
      ...parsed,
      // always keep demo orders present if missing
      orders: parsed.orders && parsed.orders.length ? parsed.orders : defaultState.orders,
      user: { ...defaultState.user, ...(parsed.user || {}) },
    }
  } catch {
    return defaultState
  }
}

function uid(prefix = 'id') {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`
}

export function StoreProvider({ children }) {
  const [state, setState] = useState(loadState)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // ignore storage errors (demo)
    }
  }, [state])

  useEffect(() => {
    if (!toast) return
    const t = window.setTimeout(() => setToast(null), 2200)
    return () => window.clearTimeout(t)
  }, [toast])

  const notify = (message, type = 'success') => setToast({ message, type, id: Date.now() })

  const api = useMemo(() => {
    const cartCount = state.cart.reduce((sum, i) => sum + i.qty, 0)
    const cartSubtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0)
    const cartDiscount = state.cart.reduce((sum, i) => sum + Math.max(0, (i.mrp || i.price) - i.price) * i.qty, 0)
    const cartDelivery = cartSubtotal > 1500 || cartSubtotal === 0 ? 0 : 49
    const cartGst = Math.round((cartSubtotal - cartDiscount) * 0.05)
    const cartTotal = Math.max(0, cartSubtotal - cartDiscount + cartDelivery + cartGst)

    return {
      state,
      toast,
      notify,
      dismissToast: () => setToast(null),
      cartCount,
      cartSubtotal,
      cartDiscount,
      cartDelivery,
      cartGst,
      cartTotal,

      addProductToCart(productId, qty = 1) {
        const product = catalog.find((p) => p.id === productId)
        if (!product) return
        setState((s) => {
          const existing = s.cart.find((i) => i.kind === 'product' && i.productId === productId)
          if (existing) {
            return {
              ...s,
              cart: s.cart.map((i) =>
                i.id === existing.id ? { ...i, qty: i.qty + qty } : i,
              ),
            }
          }
          return {
            ...s,
            cart: [
              ...s.cart,
              {
                id: uid('cart'),
                kind: 'product',
                productId,
                name: product.name,
                price: product.price,
                mrp: product.mrp,
                qty,
                image: product.image,
                meta: product.note,
              },
            ],
          }
        })
        notify('Added to cart')
      },

      addCustomCakeToCart(config) {
        const item = {
          id: uid('cart'),
          kind: 'custom',
          name: `Custom ${config.shape} Cake (${config.size.label})`,
          price: config.total,
          mrp: config.total,
          qty: config.qty || 1,
          image: config.image,
          meta: `${config.flavor} • ${config.filling} • ${config.frosting}${config.deliveryDate ? ` • ${config.deliveryDate}` : ''}`,
          details: config,
        }
        setState((s) => ({ ...s, cart: [...s.cart, item] }))
        notify('Custom cake added to cart')
      },

      updateCartQty(itemId, qty) {
        setState((s) => ({
          ...s,
          cart: s.cart
            .map((i) => (i.id === itemId ? { ...i, qty: Math.max(0, qty) } : i))
            .filter((i) => i.qty > 0),
        }))
      },

      removeFromCart(itemId) {
        setState((s) => ({ ...s, cart: s.cart.filter((i) => i.id !== itemId) }))
      },

      clearCart() {
        setState((s) => ({ ...s, cart: [] }))
      },

      toggleWishlist(productId) {
        setState((s) => {
          const next = { ...s.wishlist }
          if (next[productId]) delete next[productId]
          else next[productId] = true
          return { ...s, wishlist: next }
        })
      },

      placeOrder({ customer, address, payment, deliveryDate, note }) {
        const orderId = `SL-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`
        const subtotal = cartSubtotal
        const discount = cartDiscount
        const delivery = cartDelivery
        const gst = cartGst
        const grandTotal = cartTotal
        const items = state.cart.map((i) => ({
          name: i.name,
          variant: i.meta || (i.details ? `${i.details.flavor} / ${i.details.frosting}` : 'Standard'),
          qty: i.qty,
          price: i.price,
          mrp: i.mrp || i.price,
          image: i.image,
        }))
        const order = {
          id: orderId,
          placedAt: new Date().toISOString().slice(0, 10),
          deliveredAt: null,
          eta: deliveryDate ? `Scheduled for ${deliveryDate}` : 'Arriving soon',
          status: 'placed',
          statusIndex: 0,
          customer,
          address,
          items,
          totals: { subtotal, delivery, discount, gst, grandTotal },
          payment,
          note: note || '',
        }
        setState((s) => ({ ...s, orders: [order, ...s.orders], cart: [] }))
        notify('Order placed (demo)')
        return order
      },

      buyAgain(orderId) {
        const order = state.orders.find((o) => o.id === orderId)
        if (!order) return
        setState((s) => {
          const additions = order.items.map((it) => ({
            id: uid('cart'),
            kind: 'product',
            name: it.name,
            price: it.price,
            mrp: it.mrp || it.price,
            qty: it.qty || 1,
            image: it.image || catalog[0].image,
            meta: it.variant || 'Reorder',
          }))
          return { ...s, cart: [...s.cart, ...additions] }
        })
        notify('Items added to cart')
      },

      submitFeedback(entry) {
        setState((s) => ({ ...s, feedback: [{ id: uid('fb'), createdAt: new Date().toISOString(), ...entry }, ...s.feedback] }))
        notify('Feedback submitted (saved locally)')
      },

      subscribeNewsletter(email) {
        setState((s) => ({ ...s, newsletter: [{ email, at: new Date().toISOString() }, ...s.newsletter.filter((n) => n.email !== email)] }))
        notify('Subscribed (demo)')
      },

      signOut() {
        setState((s) => ({ ...s, user: { ...s.user, signedIn: false } }))
        notify('Signed out (demo)')
      },
      signIn() {
        setState((s) => ({ ...s, user: { ...s.user, signedIn: true } }))
        notify('Signed in (demo)')
      },
    }
  }, [state, toast])

  return <StoreContext.Provider value={api}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
