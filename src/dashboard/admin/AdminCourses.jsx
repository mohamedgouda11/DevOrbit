import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Pencil, Trash2, Plus } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '../../components/Button'
import { useCourseCatalogStore } from '../../store/courseCatalogStore'
import AlertService from '../../components/AlertService'

const emptyForm = {
  title: '',
  shortDescription: '',
  description: '',
  price: '',
  level: 'Beginner',
  durationHours: '',
  instructor: '',
  featured: false,
}

export function AdminCourses() {
  const courses = useCourseCatalogStore((s) => s.courses)
  const addCourse = useCourseCatalogStore((s) => s.addCourse)
  const updateCourse = useCourseCatalogStore((s) => s.updateCourse)
  const deleteCourse = useCourseCatalogStore((s) => s.deleteCourse)

  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)

  const startEdit = (c) => {
    setEditingId(c.id)
    setForm({
      title: c.title,
      shortDescription: c.shortDescription,
      description: c.description,
      price: String(c.price),
      level: c.level,
      durationHours: String(c.durationHours),
      instructor: c.instructor,
      featured: c.featured,
    })
  }

  const save = () => {
    const existing = courses.find((c) => c.id === editingId)
    const payload = {
      title: form.title,
      shortDescription: form.shortDescription,
      description: form.description,
      price: parseFloat(form.price) || 0,
      level: form.level,
      durationHours: parseInt(form.durationHours, 10) || 0,
      instructor: form.instructor,
      featured: form.featured,
      thumbnail:
        existing?.thumbnail ||
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80',
      lessons: existing?.lessons || [{ id: 'l1', title: 'Intro', durationMin: 10, order: 1 }],
    }
    if (editingId === 'new') {
      addCourse(payload)
      AlertService.success('تم الإضافة بنجاح', 'تم إضافة المقرر الجديد إلى الفهرس')
    } else {
      updateCourse(editingId, payload)
      AlertService.success('تم التحديث بنجاح', 'تم تحديث بيانات المقرر')
    }
    setEditingId(null)
    setForm(emptyForm)
  }

  const remove = async (id) => {
    const courseTitle = courses.find(c => c.id === id)?.title || 'المقرر'
    const confirmed = await AlertService.deleteConfirm(courseTitle)
    if (!confirmed) return
    
    deleteCourse(id)
    AlertService.success('تم الحذف بنجاح', 'تم حذف المقرر من الفهرس')
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-slate-600 dark:text-slate-400">
          Add, edit, or remove courses. Changes sync to the public catalog via local storage.
        </p>
        <Button
          onClick={() => {
            setEditingId('new')
            setForm(emptyForm)
          }}
          className="gap-2"
        >
          <Plus className="h-4 w-4" />
          Add course
        </Button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
            <tr>
              <th className="px-4 py-3 font-semibold">Title</th>
              <th className="px-4 py-3 font-semibold">Price</th>
              <th className="px-4 py-3 font-semibold">Featured</th>
              <th className="px-4 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {courses.map((c) => (
                <motion.tr
                  key={c.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="border-b border-slate-100 dark:border-slate-800"
                >
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">{c.title}</td>
                  <td className="px-4 py-3">${Number(c.price).toFixed(2)}</td>
                  <td className="px-4 py-3">{c.featured ? 'Yes' : 'No'}</td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => startEdit(c)}
                      className="mr-2 inline-flex rounded-lg p-2 text-teal-600 hover:bg-teal-50 dark:hover:bg-teal-950"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(c.id)}
                      className="inline-flex rounded-lg p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {editingId && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              {editingId === 'new' ? 'New course' : 'Edit course'}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="text-slate-600 dark:text-slate-400">Title</span>
                <input
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
                />
              </label>
              <label className="block text-sm">
                <span className="text-slate-600 dark:text-slate-400">Price</span>
                <input
                  type="number"
                  step="0.01"
                  value={form.price}
                  onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
                />
              </label>
              <label className="col-span-full block text-sm">
                <span className="text-slate-600 dark:text-slate-400">Short description</span>
                <input
                  value={form.shortDescription}
                  onChange={(e) => setForm((f) => ({ ...f, shortDescription: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
                />
              </label>
              <label className="col-span-full block text-sm">
                <span className="text-slate-600 dark:text-slate-400">Description</span>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
                />
              </label>
              <label className="block text-sm">
                <span className="text-slate-600 dark:text-slate-400">Level</span>
                <select
                  value={form.level}
                  onChange={(e) => setForm((f) => ({ ...f, level: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </label>
              <label className="block text-sm">
                <span className="text-slate-600 dark:text-slate-400">Duration (hours)</span>
                <input
                  type="number"
                  value={form.durationHours}
                  onChange={(e) => setForm((f) => ({ ...f, durationHours: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
                />
              </label>
              <label className="block text-sm">
                <span className="text-slate-600 dark:text-slate-400">Instructor</span>
                <input
                  value={form.instructor}
                  onChange={(e) => setForm((f) => ({ ...f, instructor: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
                />
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
                />
                Featured on homepage
              </label>
            </div>
            <div className="mt-6 flex gap-2">
              <Button onClick={save}>Save</Button>
              <Button variant="secondary" onClick={() => setEditingId(null)}>
                Cancel
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
