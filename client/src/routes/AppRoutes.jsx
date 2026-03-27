import { Routes, Route } from 'react-router-dom'
import PublicLayout from '../layouts/PublicLayout'
import DashboardLayout from '../layouts/DashboardLayout'
import AdminLayout from '../layouts/AdminLayout'
import PrivateRoute from './PrivateRoute'
import AdminRoute from './AdminRoute'

// Public pages
import Home from '../pages/Home'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Charities from '../pages/Charities'
import CharityDetail from '../pages/CharityDetail'
import HowItWorks from '../pages/HowItWorks'

// Subscriber pages
import Dashboard from '../pages/Dashboard'
import Scores from '../pages/Scores'
import DrawHistory from '../pages/DrawHistory'
import MyCharity from '../pages/MyCharity'
import Subscription from '../pages/Subscription'
import WinnerVerification from '../pages/WinnerVerification'

// Admin pages
import AdminDashboard from '../pages/Admin/AdminDashboard'
import ManageUsers from '../pages/Admin/ManageUsers'
import ManageDraws from '../pages/Admin/ManageDraws'
import ManageCharities from '../pages/Admin/ManageCharities'
import ManageWinners from '../pages/Admin/ManageWinners'
import Reports from '../pages/Admin/Reports'

export default function AppRoutes() {
  return (
    <Routes>
      {/* ── Public ─────────────────────────────────────── */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/charities" element={<Charities />} />
        <Route path="/charities/:id" element={<CharityDetail />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
      </Route>

      {/* ── Subscriber (requires auth + active subscription) ── */}
      <Route element={<PrivateRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/scores" element={<Scores />} />
          <Route path="/draws" element={<DrawHistory />} />
          <Route path="/my-charity" element={<MyCharity />} />
          <Route path="/subscription" element={<Subscription />} />
          <Route path="/verify-win" element={<WinnerVerification />} />
        </Route>
      </Route>

      {/* ── Admin (requires role === 'admin') ──────────── */}
      <Route element={<AdminRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<ManageUsers />} />
          <Route path="/admin/draws" element={<ManageDraws />} />
          <Route path="/admin/charities" element={<ManageCharities />} />
          <Route path="/admin/winners" element={<ManageWinners />} />
          <Route path="/admin/reports" element={<Reports />} />
        </Route>
      </Route>
    </Routes>
  )
}
