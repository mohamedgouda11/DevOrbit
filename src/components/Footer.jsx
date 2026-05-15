import { Link } from 'react-router-dom'
import { GraduationCap, Share2, Link2 } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-100/50 dark:border-slate-800 dark:bg-slate-900/40">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
              <GraduationCap className="h-8 w-8 text-teal-600" />
              Orbit Academy
            </Link>
            <p className="mt-3 max-w-md text-sm text-slate-600 dark:text-slate-400">
              Learn in-demand skills with structured courses, hands-on projects, and a community that
              keeps you accountable.
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href="https://twitter.com"
                className="text-slate-500 hover:text-teal-600 dark:hover:text-teal-400"
                aria-label="Social"
              >
                <Share2 className="h-5 w-5" />
              </a>
              <a
                href="https://github.com"
                className="text-slate-500 hover:text-teal-600 dark:hover:text-teal-400"
                aria-label="Links"
              >
                <Link2 className="h-5 w-5" />
              </a>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">Learn</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/courses" className="text-slate-600 hover:text-teal-600 dark:text-slate-400">
                  All courses
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-slate-600 hover:text-teal-600 dark:text-slate-400">
                  Create account
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">Legal</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>Privacy (demo)</li>
              <li>Terms (demo)</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
