import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, MessageCircle, CheckCircle2, ListVideo } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '../components/Button'
import { VideoPlayer } from '../components/VideoPlayer'
import { VideoPlayerSkeleton } from '../components/LoadingSkeleton'
import { fetchCourseById } from '../services/courseService'
import { buildWhatsAppPurchaseUrl } from '../lib/whatsapp'
import { useAuthStore } from '../store/authStore'
import { useOrdersStore } from '../store/ordersStore'

/** Inner view remounts when `id` changes so loading state resets without sync setState in an effect. */
function CourseDetailsBody({ id }) {
  const user = useAuthStore((s) => s.user)
  const enrollments = useAuthStore((s) => s.enrollments)
  const addEnrollment = useAuthStore((s) => s.addEnrollment)
  const addOrder = useOrdersStore((s) => s.addOrder)

  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    fetchCourseById(id).then((c) => {
      if (!cancelled) {
        setCourse(c)
        setLoading(false)
      }
    })
    return () => {
      cancelled = true
    }
  }, [id])

  const enrollment = enrollments.find((e) => e.courseId === id)
  const isActive = enrollment?.status === 'active'

  const openWhatsApp = () => {
    if (!course) return
    const url = buildWhatsAppPurchaseUrl({
      courseName: course.title,
      courseId: course.id,
      userEmail: user?.email,
    })
    addOrder({
      courseId: course.id,
      courseTitle: course.title,
      userEmail: user?.email || 'guest@session',
      message: 'Opened WhatsApp checkout from course page',
    })
    toast.success('Opening WhatsApp…')
    window.open(url, '_blank', 'noopener,noreferrer')
    if (user) {
      addEnrollment(course.id, 'pending')
      toast.info('Enrollment added as pending — activate after payment.')
    }
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="h-8 w-1/3 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
        <VideoPlayerSkeleton className="mt-8" />
      </div>
    )
  }

  if (!course) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <p className="text-lg text-slate-600 dark:text-slate-400">Course not found.</p>
        <Link to="/courses" className="mt-4 inline-block text-teal-600 hover:underline">
          Back to courses
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/courses"
        className="inline-flex items-center gap-2 text-sm font-medium text-teal-700 hover:underline dark:text-teal-400"
      >
        <ArrowLeft className="h-4 w-4" />
        All courses
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 grid gap-10 lg:grid-cols-2"
      >
        <div>
          <motion.img
            initial={{ opacity: 0.9 }}
            animate={{ opacity: 1 }}
            src={course.thumbnail}
            alt=""
            className="aspect-video w-full rounded-2xl object-cover shadow-lg"
          />
          <h1 className="mt-6 text-3xl font-bold text-slate-900 dark:text-white">{course.title}</h1>
          <p className="mt-3 text-slate-600 dark:text-slate-400">{course.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <span className="text-3xl font-bold text-teal-600 dark:text-teal-400">
              ${Number(course.price).toFixed(2)}
            </span>
            <span className="text-sm text-slate-500">
              {course.durationHours}h · {course.level} · {course.instructor}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <motion.span whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button className="gap-2" onClick={openWhatsApp}>
                <MessageCircle className="h-4 w-4" />
                Buy via WhatsApp
              </Button>
            </motion.span>
            {!user && (
              <Link to="/login">
                <Button variant="outline">Log in to track enrollment</Button>
              </Link>
            )}
          </div>
          {enrollment && (
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
              Your status:{' '}
              <strong className={isActive ? 'text-emerald-600' : 'text-amber-600'}>
                {enrollment.status}
              </strong>
            </p>
          )}
        </div>

        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <VideoPlayer
              title={`Preview: ${course.title}`}
              locked={!isActive}
              onRequestAccess={() =>
                toast.message('After WhatsApp payment, our team activates your enrollment (demo).')
              }
            />
          </motion.div>

          <div>
            <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-white">
              <ListVideo className="h-5 w-5 text-teal-600" />
              Lessons
            </h2>
            <ul className="mt-4 space-y-2">
              {course.lessons
                .slice()
                .sort((a, b) => a.order - b.order)
                .map((lesson, i) => (
                  <motion.li
                    key={lesson.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm dark:border-slate-800 dark:bg-slate-900/40"
                  >
                    <span className="flex items-center gap-2 font-medium text-slate-800 dark:text-slate-200">
                      <CheckCircle2 className="h-4 w-4 text-teal-500" />
                      {lesson.title}
                    </span>
                    <span className="text-slate-500">{lesson.durationMin} min</span>
                  </motion.li>
                ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export function CourseDetails() {
  const { id } = useParams()
  return <CourseDetailsBody key={id} id={id} />
}
