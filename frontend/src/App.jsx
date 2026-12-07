import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import MainLayout from './components/MainLayout'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ProductDetailsPage from './pages/ProductDetailsPage'
import CartPage from './pages/CartPage'
import AdminDashboard from './pages/AdminDashboard'
import VendorDashboard from './pages/VendorDashboard'
import ProductListingPage from './pages/ProductListingPage'
import DeliveryDashboard from './pages/DeliveryDashboard'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import NewArrivalsPage from './pages/NewArrivalsPage'
import ProfilePage from './pages/ProfilePage'
import OrdersPage from './pages/OrdersPage'
import VendorRegisterPage from './pages/VendorRegisterPage'
import UserDashboard from './pages/UserDashboard'
import ReturnPolicyPage from './pages/ReturnPolicyPage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'
import TermsOfServicePage from './pages/TermsOfServicePage'
import WishlistPage from './pages/WishlistPage'
import NotificationsPage from './pages/NotificationsPage'

function App() {
  return (
    <Router>
      <Routes>
        {/* Main Layout Routes */}
        <Route path="/" element={<MainLayout><HomePage /></MainLayout>} />
        <Route path="/login" element={<MainLayout><LoginPage /></MainLayout>} />
        <Route path="/register" element={<MainLayout><RegisterPage /></MainLayout>} />
        <Route path="/vendor-register" element={<VendorRegisterPage />} />
        <Route path="/products" element={<MainLayout><ProductListingPage /></MainLayout>} />
        <Route path="/products/:id" element={<MainLayout><ProductDetailsPage /></MainLayout>} />
        <Route path="/cart" element={<MainLayout><CartPage /></MainLayout>} />
        <Route path="/about" element={<MainLayout><AboutPage /></MainLayout>} />
        <Route path="/contact" element={<MainLayout><ContactPage /></MainLayout>} />
        <Route path="/new-arrivals" element={<MainLayout><NewArrivalsPage /></MainLayout>} />
        <Route path="/profile" element={<MainLayout><ProfilePage /></MainLayout>} />
        <Route path="/orders" element={<MainLayout><OrdersPage /></MainLayout>} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/return-policy" element={<MainLayout><ReturnPolicyPage /></MainLayout>} />
        <Route path="/privacy-policy" element={<MainLayout><PrivacyPolicyPage /></MainLayout>} />
        <Route path="/terms-of-service" element={<MainLayout><TermsOfServicePage /></MainLayout>} />
        <Route path="/wishlist" element={<MainLayout><WishlistPage /></MainLayout>} />
        <Route path="/notifications" element={<MainLayout><NotificationsPage /></MainLayout>} />

        {/* Dashboard Routes (No MainLayout wrapper) */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/vendor/dashboard" element={<VendorDashboard />} />
        <Route path="/delivery/dashboard" element={<DeliveryDashboard />} />
      </Routes>
    </Router>
  )
}

export default App
