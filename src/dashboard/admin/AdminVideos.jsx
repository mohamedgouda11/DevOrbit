import { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, Film, CheckCircle2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '../../components/Button'
import { useCourseCatalogStore } from '../../store/courseCatalogStore'
import AlertService from '../../components/AlertService'

/**
 * Simulated bulk upload UI — no files leave the browser.
 */
export function AdminVideos() {
  const courses = useCourseCatalogStore((s) => s.courses)
  const [courseId, setCourseId] = useState(courses[0]?.id || '')
  const [progress, setProgress] = useState(0)
  const [busy, setBusy] = useState(false)

  const simulateUpload = () => {
    if (!courseId) {
      AlertService.warning('اختر مقرراً', 'يرجى اختيار المقرر الذي تريد رفع الفيديوهات له')
      return
    }
    setBusy(true)
    setProgress(0)
    const steps = [15, 40, 72, 100]
    let i = 0
    const tick = () => {
      setProgress(steps[i])
      i++
      if (i < steps.length) {
        setTimeout(tick, 500)
      } else {
        setBusy(false)
        AlertService.success('تم الرفع بنجاح', 'تم قائمة الفيديوهات للمعالجة')
      }
    }
    setTimeout(tick, 400)
  }

  return (
    <div className="max-w-2xl space-y-8">
      <p className="text-slate-600 dark:text-slate-400">
        Upload workflow is simulated: progress bar and success toast only — no real encoding or
        storage.
      </p>

      <motion.div
        layout
        className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-10 text-center dark:border-slate-700 dark:bg-slate-900/50"
      >
        <Film className="mx-auto h-12 w-12 text-teal-600" />
        <p className="mt-4 font-medium text-slate-900 dark:text-white">Drop lesson videos here</p>
        <p className="mt-1 text-sm text-slate-500">or use the picker (demo)</p>
        <label className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-medium shadow dark:bg-slate-800">
          <Upload className="h-4 w-4" />
          Choose files
          <input type="file" multiple accept="video/*" className="hidden" onChange={() => {}} />
        </label>

        <div className="mt-8 text-left">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Attach to course</label>
          <select
            value={courseId}
            onChange={(e) => setCourseId(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
          >
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-6">
          <Button onClick={simulateUpload} disabled={busy}>
            {busy ? 'Uploading…' : 'Start simulated upload'}
          </Button>
        </div>

        {progress > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6">
            <div className="mb-1 flex justify-between text-xs text-slate-500">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <motion.div
                className="h-full rounded-full bg-teal-500"
                animate={{ width: `${progress}%` }}
              />
            </div>
            {progress === 100 && (
              <p className="mt-3 flex items-center justify-center gap-2 text-sm text-emerald-600">
                <CheckCircle2 className="h-4 w-4" /> Done
              </p>
            )}
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}
