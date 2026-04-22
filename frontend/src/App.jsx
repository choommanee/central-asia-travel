import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Toast from './components/Toast'
import { ProtectedRoute, AdminRoute } from './components/ProtectedRoute'
import Home from './pages/Home'
import SearchResults from './pages/SearchResults'
import ListingDetail from './pages/ListingDetail'
import Login from './pages/Login'
import Register from './pages/Register'
import MyBookings from './pages/MyBookings'
import AdminLayout from './pages/admin/AdminLayout'
import DealPipeline from './pages/admin/DealPipeline'
import EmailManager from './pages/admin/EmailManager'
import ListingManager from './pages/admin/ListingManager'
import SupplierDirectory from './pages/admin/SupplierDirectory'
import BookingInquiries from './pages/admin/BookingInquiries'
import Analytics from './pages/admin/Analytics'
import RevenueDashboard from './pages/admin/RevenueDashboard'
import { AuthProvider } from './stores/auth'
import { ToastProvider } from './stores/toast'

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <div className="app">
          <Navbar />
          <main className="main-content">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<SearchResults />} />
              <Route path="/listing/:slug" element={<ListingDetail />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Protected User Routes */}
              <Route path="/my-bookings" element={
                <ProtectedRoute><MyBookings /></ProtectedRoute>
              } />

              {/* Admin-only Routes */}
              <Route path="/admin" element={
                <AdminRoute><AdminLayout /></AdminRoute>
              }>
                <Route index element={<Analytics />} />
                <Route path="deals" element={<DealPipeline />} />
                <Route path="emails" element={<EmailManager />} />
                <Route path="listings" element={<ListingManager />} />
                <Route path="suppliers" element={<SupplierDirectory />} />
                <Route path="bookings" element={<BookingInquiries />} />
                <Route path="revenue" element={<RevenueDashboard />} />
              </Route>
            </Routes>
          </main>
          <Footer />
          <Toast />
        </div>
      </ToastProvider>
    </AuthProvider>
  )
}
