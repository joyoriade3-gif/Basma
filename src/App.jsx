import React from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import ShopPage from './pages/ShopPage'
import ContactPage from './pages/ContactPage'
import CartPage from './pages/CartPage'
import WhatsAppFloat from './components/WhatsAppFloat'
import ErrorPage from './pages/ErrorPage'

const App = () => {
  const location = useLocation();
  const isCartPage = location.pathname === '/cart';

  return (
    <div>
      {!isCartPage && <WhatsAppFloat/>}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path='*' element={<ErrorPage/>} />
      </Routes>
    </div>
  )
}

export default App