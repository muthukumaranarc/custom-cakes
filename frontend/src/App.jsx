import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import ProductsPage from './pages/ProductsPage'
import CustomCakePage from './pages/CustomCakePage'
import OrdersPage from './pages/OrdersPage'
import FeedbackPage from './pages/FeedbackPage'
import HelpPage from './pages/HelpPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import AccountPage from './pages/AccountPage'
import NotFoundPage from './pages/NotFoundPage'
import ScrollToTop from './components/ui/ScrollToTop'
import Toast from './components/ui/Toast'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Toast />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/custom-cake" element={<CustomCakePage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/feedback" element={<FeedbackPage />} />
        <Route path="/help" element={<HelpPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}
