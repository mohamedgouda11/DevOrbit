import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { mockCourses } from '../services/mockData'

/**
 * Client-side "catalog" the admin can mutate; persisted so changes survive refresh.
 */
export const useCourseCatalogStore = create(
  persist(
    (set, get) => ({
      courses: mockCourses,

      addCourse: (course) =>
        set({
          courses: [...get().courses, { ...course, id: course.id || crypto.randomUUID() }],
        }),

      updateCourse: (id, patch) =>
        set({
          courses: get().courses.map((c) => (c.id === id ? { ...c, ...patch } : c)),
        }),

      deleteCourse: (id) => set({ courses: get().courses.filter((c) => c.id !== id) }),

      resetCatalog: () => set({ courses: mockCourses }),
    }),
    { name: 'academy-course-catalog' },
  ),
)
