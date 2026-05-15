import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BookOpen } from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import { useCourseCatalogStore } from '../store/courseCatalogStore'
import { Button } from '../components/Button'
import { toast } from 'sonner'
import AlertService from '../components/AlertService'

const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06 },
  }),
}

export function StudentDashboard() {
  const enrollments = useAuthStore((s) => s.enrollments)
  const activateEnrollment = useAuthStore((s) => s.activateEnrollment)
  const courses = useCourseCatalogStore((s) => s.courses)

  const rows = enrollments.map((e) => ({
    ...e,
    course: courses.find((c) => c.id === e.courseId),
  }))

  return (
    <div>
      {rows.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900/40"
        >
          <BookOpen className="mx-auto h-12 w-12 text-slate-400" />
          <p className="mt-4 text-lg font-medium text-slate-800 dark:text-slate-200">No enrollments yet</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Purchase a course via WhatsApp from the catalog — your seat will show here as pending until
            activated.
          </p>
          <Link
            to="/courses"
            className="mt-6 inline-block rounded-xl bg-teal-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-teal-700"
          >
            Browse courses
          </Link>
        </motion.div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {rows.map((row, i) => (
            <motion.div
              key={row.courseId}
              custom={i}
              initial="hidden"
              animate="show"
              variants={cardVariants}
              layout
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/60"
            >
              {row.course?.thumbnail && (
                <img src={row.course.thumbnail} alt="" className="h-36 w-full object-cover" />
              )}
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-semibold text-slate-900 dark:text-white">
                    {row.course?.title || 'Unknown course'}
                  </h2>
                  <span
                    className={
                      row.status === 'active'
                        ? 'shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900 dark:bg-amber-950 dark:text-amber-200'
                    }
                  >
                    {row.status}
                  </span>
                </div>
                <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
                  {row.course?.shortDescription}
                </p>
                <div className="mt-4">
                  <div className="mb-1 flex justify-between text-xs text-slate-500">
                    <span>Progress</span>
                    <span>{row.progress}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${row.progress}%` }}
                      transition={{ duration: 0.6 }}
                      className="h-full rounded-full bg-teal-500"
                    />
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <Link
                    to={row.course ? `/courses/${row.course.id}` : '/courses'}
                    className="text-sm font-medium text-teal-600 hover:underline dark:text-teal-400"
                  >
                    Open course →
                  </Link>
                  {row.status === 'pending' && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        activateEnrollment(row.courseId)
                        AlertService.success('تم التفعيل', 'تم تفعيل الدورة - ستتمكن من الوصول إلى دروس الفيديو')
                      }}
                    >
                      Simulate activation
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
