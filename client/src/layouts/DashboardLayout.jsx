import { Outlet } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import DashboardNav from '../components/layout/DashboardNav'

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <DashboardNav />
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
