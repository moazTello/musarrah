import { listDocuments } from './documents'
import { listInspections } from './inspections'

// عدد الأيام بين اليوم وتاريخ معيّن (موجب = بالمستقبل)
function daysUntil(dateStr) {
  if (!dateStr) return null
  const target = new Date(dateStr)
  const now = new Date()
  const diff = target - now
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}

/**
 * إحصائيات اللوحة — محسوبة محلياً من القوائم.
 * لاحقاً بس يجهز endpoint بالباك، نبدّل هالدالة بنداء واحد.
 */
export async function getDashboardStats() {
  const [docsData, inspData] = await Promise.all([
    listDocuments(),
    listInspections(),
  ])

  const documents = docsData.documents || []
  const inspections = inspData.inspections || []

  // التصاريح المنتهية والقريبة من الانتهاء
  let expired = 0
  let expiringSoon = 0
  for (const doc of documents) {
    const d = daysUntil(doc.license_duration)
    if (d === null) continue
    if (d < 0) expired++
    else if (d <= 30) expiringSoon++
  }

  const openInspections = inspections.filter((i) => i.status === 'open').length

  return {
    totalDocuments: documents.length,
    expired,
    expiringSoon,
    totalInspections: inspections.length,
    openInspections,
  }
}