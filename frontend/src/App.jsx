import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import ProductsPage from './pages/ProductsPage'
import CustomCakePage from './pages/CustomCakePage'
import OrdersPage from './pages/OrdersPage'
import FeedbackPage from './pages/FeedbackPage'
import HelpPage from './pages/HelpPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/custom-cake" element={<CustomCakePage />} />
      <Route path="/orders" element={<OrdersPage />} />
      <Route path="/feedback" element={<FeedbackPage />} />
      <Route path="/help" element={<HelpPage />} />
    </Routes>
  )
}
