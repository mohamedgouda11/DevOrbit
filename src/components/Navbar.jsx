import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, GraduationCap, LogOut } from 'lucide-react'
import { toast } from 'sonner'
import { useTranslation } from 'react-i18next'
import { Button } from './Button'
import { LanguageSwitcher } from './LanguageSwitcher'
import { useAuthStore } from '../store/authStore'
import { cn } from '../lib/utils'
import AlertService from './AlertService'

const navLinkClass = ({ isActive }) =>
  cn(
    'text-sm font-medium transition-colors',
    isActive
      ? 'text-teal-600 dark:text-teal-400'
      : 'text-slate-600 hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-400',
  )

export function Navbar() {
  const { t } = useTranslation()
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const [open, setOpen] = useState(false)

  const links = [
    { to: '/', label: t('navbar.home') },
    { to: '/courses', label: t('navbar.courses') },
    { to: '/articles', label: t('navbar.articles') },
    { to: '/about', label: t('navbar.about') },
    ...(user
      ? [
          { to: '/dashboard', label: t('navbar.dashboard') },
          ...(user.role === 'admin' ? [{ to: '/admin', label: t('navbar.admin') }] : []),
        ]
      : []),
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
          <GraduationCap className="h-8 w-8 text-teal-600 dark:text-teal-400" />
          <span className="hidden sm:inline">Orbit Academy</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={navLinkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          {!user ? (
            <>
              <Link to="/login" className="hidden sm:block">
                <Button variant="ghost" size="sm">
                  {t('navbar.login')}
                </Button>
              </Link>
            </>
          ) : (
            <>
              <span className="hidden max-w-[140px] truncate text-sm text-slate-500 dark:text-slate-400 sm:block">
                {user.email}
              </span>
              <Button
                variant="ghost"
                size="sm"
                className="hidden sm:inline-flex"
                onClick={() => {
                  logout()
                  AlertService.success('تم تسجيل الخروج', 'إلى اللقاء!')
                }}
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          )}

          <button
            type="button"
            className="rounded-lg p-2 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-slate-200 dark:border-slate-800 md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
                >
                  {l.label}
                </NavLink>
              ))}
              {!user && (
                <Link to="/login" onClick={() => setOpen(false)} className="px-3 py-2">
                  {t('navbar.login')}
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
