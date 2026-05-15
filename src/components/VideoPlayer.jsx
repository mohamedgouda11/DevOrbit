import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, Play } from 'lucide-react'
import { VideoPlayerSkeleton } from './LoadingSkeleton'
import { Button } from './Button'

/**
 * Decorative video UI — no real stream; shows a locked overlay when the course is not active.
 */
export function VideoPlayer({ title, locked, onRequestAccess }) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 700)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-black shadow-xl dark:border-slate-800">
      <AnimatePresence mode="wait">
        {!ready ? (
          <motion.div key="sk" exit={{ opacity: 0 }}>
            <VideoPlayerSkeleton className="!aspect-video w-full rounded-none border-0" />
          </motion.div>
        ) : (
          <motion.div
            key="player"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative aspect-video bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900/40"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                className="rounded-full bg-white/15 p-6 shadow-lg backdrop-blur-md"
                aria-label="Play preview"
              >
                <Play className="h-14 w-14 text-white" fill="white" />
              </motion.button>
            </div>
            <p className="absolute bottom-4 left-4 right-4 text-center text-sm text-white/85">{title}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {ready && locked && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-slate-950/88 px-6 text-center backdrop-blur-sm"
        >
          <Lock className="h-10 w-10 text-amber-400" />
          <p className="max-w-sm text-sm font-medium text-white">
            Full lessons are locked until your enrollment is active. Purchase via WhatsApp; we will
            activate your access.
          </p>
          {onRequestAccess && (
            <Button variant="secondary" size="sm" onClick={onRequestAccess}>
              Enrollment help
            </Button>
          )}
        </motion.div>
      )}
    </div>
  )
}
