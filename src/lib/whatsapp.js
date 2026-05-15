import { WHATSAPP_PHONE } from '../services/mockData'

/** Builds wa.me link with optional course + user context. */
export function buildWhatsAppPurchaseUrl({ courseName, courseId, userEmail }) {
  const phone = WHATSAPP_PHONE.replace(/\D/g, '')
  const text = [
    `Hello! I'd like to purchase a course on Orbit Academy.`,
    `Course: ${courseName}`,
    `Course ID: ${courseId}`,
    `My email: ${userEmail || '(not logged in)'}`,
  ].join('\n')
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
}
