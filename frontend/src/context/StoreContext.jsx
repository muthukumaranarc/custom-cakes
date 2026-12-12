import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { products as catalog } from '../data/products'

const StoreContext = createContext(null)
const STORAGE_KEY = 'sugarloom_store_v2'

const defaultState = {
  cart: [],
  wishlist: {},
  orders: [
    {
      id: 'SL-2026-1048',
      placedAt: '2026-04-12',
      deliveredAt: null,
      eta: 'Arriving Today by 7:00 PM',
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
          variant: '1 kg · Eggless · "Happy Birthday!"',
          qty: 1,
          price: 1499,
          imageKey: 'order-cake',
        },
      ],
      totals: { subtotal: 1499, delivery: 0, discount: 0, gst: 75, grandTotal: 1574 },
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
          name: 'Classic Ivory Wedding Tier',
          variant: '1.5 kg · Custom floral message',
          qty: 1,
          price: 2999,
          imageKey: 'product-2',
        },
      ],
      totals: { subtotal: 2999, delivery: 0, discount: 0, gst: 150, grandTotal: 3149 },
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
      // ignore storage errors
    }
  }, [state])

  useEffect(() => {
    if (!toast) return
    const t = window.setTimeout(() => setToast(null), 2600)
    return () => window.clearTimeout(t)
  }, [toast])

  const notify = (message, type = 'success') => setToast({ message, type, id: Date.now() })

  const api = useMemo(() => {
    const cartCount = state.cart.reduce((sum, i) => sum + i.qty, 0)
    const cartSubtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0)
    const cartDelivery = cartSubtotal >= 1500 || cartSubtotal === 0 ? 0 : 75
    const cartGst = Math.round(cartSubtotal * 0.05)
    const cartTotal = cartSubtotal + cartDelivery + cartGst

    return {
      state,
      toast,
      notify,
      dismissToast: () => setToast(null),
      cartCount,
      cartSubtotal,
      cartDiscount: 0,
      cartDelivery,
      cartGst,
      cartTotal,

      addProductToCart(productId, qty = 1, options = {}) {
        const product = catalog.find((p) => p.id === productId)
        if (!product) return

        const selectedWeight = options.weight || product.weights?.[1] || product.weights?.[0]
        const weightLabel = selectedWeight?.label || '1 kg'
        const unitPrice = selectedWeight?.price ?? product.price
        const dietaryPref = options.dietary || (product.dietary.includes('Eggless') ? 'Eggless' : 'Classic')
        const inscription = (options.inscription || '').trim()

        const variantMeta = [
          weightLabel,
          dietaryPref,
          inscription ? `Message: "${inscription}"` : null,
        ]
          .filter(Boolean)
          .join(' · ')

        const variantKey = `${productId}_${weightLabel}_${dietaryPref}_${inscription}`

        setState((s) => {
          const existing = s.cart.find((i) => i.kind === 'product' && i.variantKey === variantKey)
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
                variantKey,
                name: product.name,
                price: unitPrice,
                qty,
                image: product.image,
                meta: variantMeta,
              },
            ],
          }
        })
        notify(`${product.name} added to bag`)
      },

      addCustomCakeToCart(config) {
        const item = {
          id: uid('cart'),
          kind: 'custom',
          name: `Bespoke ${config.shape} Cake (${config.size.label})`,
          price: config.unitPrice || config.total,
          qty: config.qty || 1,
          image: config.image,
          meta: `${config.flavor} · ${config.filling} · ${config.frosting}${config.deliveryDate ? ` · ${config.deliveryDate}` : ''}`,
          details: config,
        }
        setState((s) => ({ ...s, cart: [...s.cart, item] }))
        notify('Custom cake added to bag')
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
        notify('Item removed from bag')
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
        const delivery = cartDelivery
        const gst = cartGst
        const grandTotal = cartTotal
        const items = state.cart.map((i) => ({
          name: i.name,
          variant: i.meta || (i.details ? `${i.details.flavor} · ${i.details.frosting}` : 'Signature'),
          qty: i.qty,
          price: i.price,
          image: i.image,
        }))
        const order = {
          id: orderId,
          placedAt: new Date().toISOString().slice(0, 10),
          deliveredAt: null,
          eta: deliveryDate ? `Scheduled for ${deliveryDate}` : 'Scheduled for tomorrow',
          status: 'placed',
          statusIndex: 0,
          customer,
          address,
          items,
          totals: { subtotal, delivery, discount: 0, gst, grandTotal },
          payment,
          note: note || '',
        }
        setState((s) => ({ ...s, orders: [order, ...s.orders], cart: [] }))
        notify(`Order ${orderId} confirmed`)
        return order
      },

      buyAgain(orderId) {
        const order = state.orders.find((o) => o.id === orderId)
        if (!order) return
        setState((s) => {
          const additions = order.items.map((it) => {
            const matched = catalog.find((p) => p.name === it.name)
            return {
              id: uid('cart'),
              kind: 'product',
              productId: matched?.id,
              name: it.name,
              price: it.price,
              qty: it.qty || 1,
              image: it.image || matched?.image || catalog[0].image,
              meta: it.variant || 'Reorder',
            }
          })
          return { ...s, cart: [...s.cart, ...additions] }
        })
        notify('Items added to bag')
      },

      submitFeedback(entry) {
        setState((s) => ({
          ...s,
          feedback: [{ id: uid('fb'), createdAt: new Date().toISOString(), ...entry }, ...s.feedback],
        }))
        notify('Thank you for your feedback')
      },

      subscribeNewsletter(email) {
        setState((s) => ({
          ...s,
          newsletter: [{ email, at: new Date().toISOString() }, ...s.newsletter.filter((n) => n.email !== email)],
        }))
        notify('Welcome to Sugarloom tasting notes')
      },

      signOut() {
        setState((s) => ({ ...s, user: { ...s.user, signedIn: false } }))
        notify('Signed out')
      },

      signIn() {
        setState((s) => ({ ...s, user: { ...s.user, signedIn: true } }))
        notify('Signed in')
      },

      resetDemoData() {
        try {
          localStorage.removeItem(STORAGE_KEY)
          localStorage.removeItem('sugarloom_custom_draft')
        } catch {
          // ignore
        }
        setState(defaultState)
        notify('Storefront data reset')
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
