import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock, BarChart3 } from 'lucide-react'
import { cn } from '../lib/utils'

export function CourseCard({ course, index = 0 }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      whileHover={{ scale: 1.02, y: -4 }}
      className={cn(
        'group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm',
        'dark:border-slate-800 dark:bg-slate-900/60',
      )}
    >
      <Link to={`/courses/${course.id}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={course.thumbnail}
            alt=""
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2 py-0.5 text-xs font-medium text-slate-900">
            {course.level}
          </span>
        </div>
        <div className="p-4">
          <h3 className="line-clamp-2 font-semibold text-slate-900 dark:text-white">{course.title}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
            {course.shortDescription}
          </p>
          <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {course.durationHours}h
            </span>
            <span className="flex items-center gap-1">
              <BarChart3 className="h-3.5 w-3.5" />
              {course.instructor}
            </span>
          </div>
          <p className="mt-3 text-lg font-bold text-teal-600 dark:text-teal-400">
            ${Number(course.price).toFixed(2)}
          </p>
        </div>
      </Link>
    </motion.article>
  )
}
