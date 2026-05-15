import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  BookOpen,
  Video,
  Users,
  MessageCircle,
  PanelLeft,
  ArrowLeft,
  FileText,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { cn } from '../../lib/utils'

const links = [
  { to: '/admin/courses', label: 'Courses', icon: BookOpen },
  { to: '/admin/videos', label: 'Videos', icon: Video },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/articles', label: 'Articles', icon: FileText },
  { to: '/admin/orders', label: 'WhatsApp orders', icon: MessageCircle },
]

export function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()

  return (
    <div className="flex min-h-screen bg-slate-100 dark:bg-slate-950">
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 72 : 260 }}
        transition={{ type: 'spring', stiffness: 320, damping: 32 }}
        className="sticky top-0 flex h-screen flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-3 dark:border-slate-800">
          {!collapsed && (
            <span className="truncate pl-1 text-sm font-semibold text-slate-900 dark:text-white">
              Admin
            </span>
          )}
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            aria-label="Toggle sidebar"
          >
            <PanelLeft className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex-1 space-y-1 p-2">
          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-teal-600 text-white dark:bg-teal-600'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800',
                )
              }
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-slate-200 p-2 dark:border-slate-800">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" />
            {!collapsed && 'Back to site'}
          </Link>
        </div>
      </motion.aside>

      <div className="flex-1 overflow-auto">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 px-6 py-4 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
          <h1 className="text-lg font-semibold text-slate-900 dark:text-white">Administration</h1>
        </header>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.2 }}
            className="p-6"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
