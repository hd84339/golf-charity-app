import { Outlet } from 'react-router-dom'
import AdminSidebar from '../components/layout/AdminSidebar'

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-gray-950">
      <AdminSidebar />
      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}
