import { Routes, Route, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Toaster } from 'sonner'
import { MainLayout } from './layouts/MainLayout'
import { DashboardLayout } from './layouts/DashboardLayout'
import { AdminLayout } from './dashboard/admin/AdminLayout'
import { ProtectedRoute } from './components/ProtectedRoute'
import { Landing } from './pages/Landing'
import { Courses } from './pages/Courses'
import { CourseDetails } from './pages/CourseDetails'
import { Login } from './pages/Login'
import { NotFound } from './pages/NotFound'
import { Articles } from './pages/Articles'
import { ArticleDetail } from './pages/ArticleDetail'
import { About } from './pages/About'
import { StudentDashboard } from './dashboard/StudentDashboard'
import { AdminCourses } from './dashboard/admin/AdminCourses'
import { AdminVideos } from './dashboard/admin/AdminVideos'
import { AdminUsers } from './dashboard/admin/AdminUsers'
import { AdminOrders } from './dashboard/admin/AdminOrders'
import { AdminArticles } from './dashboard/admin/AdminArticles'

function PageFade({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
    >
      {children}
    </motion.div>
  )
}

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route
            index
            element={
              <PageFade>
                <Landing />
              </PageFade>
            }
          />
          <Route
            path="courses"
            element={
              <PageFade>
                <Courses />
              </PageFade>
            }
          />
          <Route
            path="courses/:id"
            element={
              <PageFade>
                <CourseDetails />
              </PageFade>
            }
          />
          <Route
            path="about"
            element={
              <PageFade>
                <About />
              </PageFade>
            }
          />
          <Route
            path="articles"
            element={
              <PageFade>
                <Articles />
              </PageFade>
            }
          />
          <Route
            path="articles/:id"
            element={
              <PageFade>
                <ArticleDetail />
              </PageFade>
            }
          />
          <Route
            path="login"
            element={
              <PageFade>
                <Login />
              </PageFade>
            }
          />
          <Route
            path="*"
            element={
              <PageFade>
                <NotFound />
              </PageFade>
            }
          />
        </Route>

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<StudentDashboard />} />
        </Route>

        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="courses" replace />} />
          <Route path="courses" element={<AdminCourses />} />
          <Route path="videos" element={<AdminVideos />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="articles" element={<AdminArticles />} />
          <Route path="orders" element={<AdminOrders />} />
        </Route>
      </Routes>
      <Toaster richColors position="top-right" closeButton />
    </>
  )
}
