import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { mockWhatsappOrders } from '../services/mockData'

/**
 * WhatsApp "orders" / requests: starts from mock data, appends user-generated rows.
 */
export const useOrdersStore = create(
  persist(
    (set, get) => ({
      orders: mockWhatsappOrders,

      addOrder: ({ courseId, courseTitle, userEmail, message }) => {
        const row = {
          id: crypto.randomUUID(),
          courseId,
          courseTitle,
          userEmail,
          message,
          status: 'pending',
          createdAt: new Date().toISOString(),
        }
        set({ orders: [row, ...get().orders] })
        return row
      },

      updateStatus: (id, status) => {
        set({
          orders: get().orders.map((o) => (o.id === id ? { ...o, status } : o)),
        })
      },
    }),
    { name: 'academy-orders' },
  ),
)
