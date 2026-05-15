import { Outlet, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LayoutDashboard, LogOut } from 'lucide-react'
import { Navbar } from '../components/Navbar'
import { Button } from '../components/Button'
import { useAuthStore } from '../store/authStore'
import { toast } from 'sonner'
import AlertService from '../components/AlertService'

export function DashboardLayout() {
  const logout = useAuthStore((s) => s.logout)

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-teal-100 p-3 dark:bg-teal-950/50">
              <LayoutDashboard className="h-8 w-8 text-teal-700 dark:text-teal-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Student dashboard</h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">Your enrollments and progress</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Link to="/courses">
              <Button variant="secondary">Browse courses</Button>
            </Link>
            <Button
              variant="outline"
              onClick={() => {
                logout()
                AlertService.success('تم تسجيل الخروج', 'إلى اللقاء!')
              }}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Log out
            </Button>
          </div>
        </motion.div>
        <Outlet />
      </div>
    </div>
  )
}
