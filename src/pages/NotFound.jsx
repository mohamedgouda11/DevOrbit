import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '../components/Button'

export function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
      >
        <p className="text-8xl font-black text-teal-600/30 dark:text-teal-500/20">404</p>
        <h1 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">Page not found</h1>
        <p className="mt-2 max-w-md text-slate-600 dark:text-slate-400">
          The page you are looking for does not exist or was moved.
        </p>
        <Link to="/" className="mt-8 inline-block">
          <Button>Back home</Button>
        </Link>
      </motion.div>
    </div>
  )
}
