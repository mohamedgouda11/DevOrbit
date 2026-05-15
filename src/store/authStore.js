import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { loginUser, registerUser, sanitizeUser } from '../services/authService'

/**
 * Auth + enrollments. Persisted so dashboard survives refresh.
 * Enrollment status: pending (awaiting activation) | active (full access).
 */
export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      /** @type {{ courseId: string, status: 'pending'|'active', progress: number }[]} */
      enrollments: [],

      setUser: (user) => set({ user: sanitizeUser(user) }),

      logout: () => set({ user: null }),

      register: async (payload) => {
        const { email, password, deviceId, name } = payload
        const result = registerUser({ email, password, deviceId, name })
        if (!result.ok) return result
        set({ user: result.user })
        return { ok: true }
      },

      login: async (payload) => {
        const { email, password, deviceId } = payload
        const result = loginUser({ email, password, deviceId })
        if (!result.ok) return result
        set({ user: result.user })
        return { ok: true }
      },

      /** Demo: add course interest / post-WhatsApp enrollment as pending. */
      addEnrollment: (courseId, status = 'pending') => {
        const { enrollments } = get()
        if (enrollments.some((e) => e.courseId === courseId)) return
        set({
          enrollments: [...enrollments, { courseId, status, progress: status === 'active' ? 5 : 0 }],
        })
      },

      setProgress: (courseId, progress) => {
        set({
          enrollments: get().enrollments.map((e) =>
            e.courseId === courseId ? { ...e, progress: Math.min(100, Math.max(0, progress)) } : e,
          ),
        })
      },

      /** Admin demo: flip pending → active from UI elsewhere if needed */
      activateEnrollment: (courseId) => {
        set({
          enrollments: get().enrollments.map((e) =>
            e.courseId === courseId ? { ...e, status: 'active', progress: e.progress || 10 } : e,
          ),
        })
      },
    }),
    { name: 'academy-auth-store' },
  ),
)
