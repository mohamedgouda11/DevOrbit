import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { CourseCard } from '../components/CourseCard'
import { CourseGridSkeleton } from '../components/LoadingSkeleton'
import { fetchCourses } from '../services/courseService'

export function Courses() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCourses().then((data) => {
      setCourses(data)
      setLoading(false)
    })
  }, [])

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 max-w-2xl"
      >
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white">All courses</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400">
          Browse our catalog. Click a course for details, curriculum, and WhatsApp checkout.
        </p>
      </motion.div>

      {loading ? (
        <CourseGridSkeleton count={6} />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
        </div>
      )}
    </div>
  )
}
