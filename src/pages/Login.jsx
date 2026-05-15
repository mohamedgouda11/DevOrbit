import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { Button } from '../components/Button'
import { useAuthStore } from '../store/authStore'
import { useFingerprint } from '../hooks/useFingerprint'
import AlertService from '../components/AlertService'

export function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const login = useAuthStore((s) => s.login)
  const { visitorId, loading: fpLoading } = useFingerprint()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!visitorId) {
      AlertService.warning('جهازك غير معروف', 'يرجى الانتظار قليلاً لإتمام التحقق من الجهاز')
      return
    }
    setSubmitting(true)
    const result = await login({ email, password, deviceId: visitorId })
    setSubmitting(false)
    if (!result.ok) {
      AlertService.error('فشل تسجيل الدخول', result.error)
      return
    }
    AlertService.success('مرحباً بعودتك!', 'تم تسجيل الدخول بنجاح')

    const from = location.state?.from?.pathname
    const destination =
      from || (result.user?.role === 'admin' ? '/admin' : '/dashboard')

    navigate(destination, { replace: true })
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md flex-col justify-center px-4 py-16">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Log in</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          One device per account — your browser fingerprint must match the device you registered with.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>

          {fpLoading && (
            <p className="text-xs text-amber-600 dark:text-amber-400">Preparing secure device check…</p>
          )}

          <Button type="submit" className="w-full" disabled={submitting || fpLoading || !visitorId}>
            {submitting ? 'Signing in…' : 'Log in'}
          </Button>
        </form>

        <p className="mt-4 rounded-xl bg-slate-100 p-3 text-xs text-slate-600 dark:bg-slate-900 dark:text-slate-400">
          Demo: <code className="text-teal-700 dark:text-teal-300">admin@academy.com</code> /{' '}
          <code>admin123</code> or <code>student@academy.com</code> / <code>student123</code> — first login
          binds this device.
        </p>
      </motion.div>
    </div>
  )
}
