import { motion } from 'framer-motion'
import { useOrdersStore } from '../../store/ordersStore'
import { Button } from '../../components/Button'
import { toast } from 'sonner'
import AlertService from '../../components/AlertService'

export function AdminOrders() {
  const orders = useOrdersStore((s) => s.orders)
  const updateStatus = useOrdersStore((s) => s.updateStatus)

  return (
    <div className="space-y-4">
      <p className="text-slate-600 dark:text-slate-400">
        WhatsApp requests logged when learners open checkout from a course page (plus seed rows).
      </p>
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
            <tr>
              <th className="px-4 py-3 font-semibold">Course</th>
              <th className="px-4 py-3 font-semibold">Email</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o, i) => (
              <motion.tr
                key={o.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.04 }}
                className="border-b border-slate-100 dark:border-slate-800"
              >
                <td className="px-4 py-3">
                  <div className="font-medium text-slate-900 dark:text-slate-100">{o.courseTitle}</div>
                  <div className="text-xs text-slate-500">{o.courseId}</div>
                </td>
                <td className="px-4 py-3">{o.userEmail}</td>
                <td className="px-4 py-3 capitalize">{o.status}</td>
                <td className="px-4 py-3">
                  {o.status === 'pending' && (
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => {
                        updateStatus(o.id, 'contacted')
                        AlertService.success('تم الوضع علامة', 'تم وضع علامة على الطلب بأنه تمت مراجعته')
                      }}
                    >
                      Mark contacted
                    </Button>
                  )}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
