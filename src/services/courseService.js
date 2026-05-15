import { useCourseCatalogStore } from '../store/courseCatalogStore'

/** Simulated delay to demonstrate loading skeletons. */
function delay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function fetchCourses() {
  await delay()
  return [...useCourseCatalogStore.getState().courses]
}

export async function fetchCourseById(id) {
  await delay(300)
  const courses = useCourseCatalogStore.getState().courses
  return courses.find((c) => c.id === id) ?? null
}

export async function fetchFeaturedCourses() {
  await delay(250)
  return useCourseCatalogStore.getState().courses.filter((c) => c.featured)
}
