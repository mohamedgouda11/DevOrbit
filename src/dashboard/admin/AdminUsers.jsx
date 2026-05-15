import { motion } from 'framer-motion'
import { Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { mockPlatformUsers } from '../../services/mockData'
import { getStoredUsers, updateUserProfile, deleteUser } from '../../services/authService'
import AlertService from '../../components/AlertService'

/** Merges mock directory rows with locally registered accounts. */
export function AdminUsers() {
  const [storedUsers, setStoredUsers] = useState(getStoredUsers())
  const [editUser, setEditUser] = useState(null)
  const [formValues, setFormValues] = useState({ name: '', email: '', role: 'student' })
  const [error, setError] = useState('')

  const merged = useMemo(() => {
    const mergedRaw = [
      ...mockPlatformUsers.map((u) => ({ ...u, source: 'seed' })),
      ...storedUsers.map((u) => ({ ...u, source: 'local', name: u.name || u.email })),
    ]

    const seen = new Set()
    return mergedRaw.filter((u) => {
      const key = u.email.toLowerCase()
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
  }, [storedUsers])

  const openEdit = (user) => {
    setEditUser(user)
    setFormValues({ name: user.name || '', email: user.email || '', role: user.role || 'student' })
    setError('')
  }

  const closeEdit = () => {
    setEditUser(null)
    setError('')
  }

  const handleChange = (field, value) => {
    setFormValues((prev) => ({ ...prev, [field]: value }))
  }

  
  const handleDelete = async (user) => {
    // Seed users (mock data) cannot be deleted
    if (user.source === 'seed') {
      AlertService.warning(
        'لا يمكن الحذف',
        'لا يمكن حذف المستخدمين التجريبيين الافتراضيين.'
      )
      return
    }

    const confirmed = await AlertService.deleteConfirm(user.name)
    if (!confirmed) return

    try {
      const result = deleteUser(user.id || user.email)
      if (!result.ok) {
        AlertService.error('فشل في الحذف', 'حدث خطأ أثناء حذف المستخدم.')
        return
      }
      setStoredUsers(getStoredUsers())
      AlertService.success('تم الحذف بنجاح', `تم حذف المستخدم "${user.name}" بنجاح.`)
    } catch (error) {
      console.error('Failed to delete user:', error)
      AlertService.error('فشل في الحذف', 'حدث خطأ أثناء حذف المستخدم.')
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmedName = formValues.name.trim()
    const trimmedEmail = formValues.email.trim().toLowerCase()

    if (!trimmedName || !trimmedEmail) {
      setError('Name and email are required.')
      return
    }

    const result = updateUserProfile({
      ...editUser,
      name: trimmedName,
      email: trimmedEmail,
      role: formValues.role,
    })

    if (!result.ok) {
      setError(result.error)
      return
    }

    setStoredUsers(getStoredUsers())
    closeEdit()
  }

  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Admin users</p>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Edit student information</h2>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
            <tr>
              <th className="px-4 py-3 font-semibold">Name</th>
              <th className="px-4 py-3 font-semibold">Email</th>
              <th className="px-4 py-3 font-semibold">Role</th>
              <th className="px-4 py-3 font-semibold">Source</th>
              <th className="px-4 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {merged.map((u, i) => (
              <motion.tr
                key={u.id || `${u.email}-${i}`}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className="border-b border-slate-100 dark:border-slate-800"
              >
                <td className="px-4 py-3">{u.name}</td>
                <td className="px-4 py-3">{u.email}</td>
                <td className="px-4 py-3 capitalize">{u.role}</td>
                <td className="px-4 py-3 text-slate-500">{u.source}</td>
                <td className="px-4 py-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(u)}
                    className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(u)}
                    className="rounded-full bg-rose-100 p-2 text-rose-700 transition hover:bg-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:hover:bg-rose-950"
                    title="Delete user"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {editUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Edit user</p>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Update student information</h3>
              </div>
              <button
                type="button"
                onClick={closeEdit}
                className="rounded-full px-3 py-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Close
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5 px-6 py-6">
              <div className="grid gap-5 md:grid-cols-2">
                <label className="space-y-2 text-sm">
                  <span className="font-medium text-slate-700 dark:text-slate-300">Name</span>
                  <input
                    value={formValues.name}
                    onChange={(event) => handleChange('name', event.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:ring-teal-500/20"
                    placeholder="Student name"
                  />
                </label>
                <label className="space-y-2 text-sm">
                  <span className="font-medium text-slate-700 dark:text-slate-300">Email</span>
                  <input
                    value={formValues.email}
                    onChange={(event) => handleChange('email', event.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:ring-teal-500/20"
                    placeholder="student@example.com"
                    type="email"
                  />
                </label>
              </div>

              <label className="space-y-2 text-sm">
                <span className="font-medium text-slate-700 dark:text-slate-300">Role</span>
                <select
                  value={formValues.role}
                  onChange={(event) => handleChange('role', event.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:ring-teal-500/20"
                >
                  <option value="student">Student</option>
                  <option value="admin">Admin</option>
                </select>
              </label>

              {error && <p className="rounded-2xl bg-rose-100 px-4 py-3 text-sm text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">{error}</p>}

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="submit"
                  className="rounded-2xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
                >
                  Save changes
                </button>
                <button
                  type="button"
                  onClick={closeEdit}
                  className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
