import { useState } from 'react'
import PrintableDocument from './PrintableDocument'
import { LETTERHEADS } from '../utils/letterheads'
import { printDocument, exportPdf } from '../utils/print'

export default function PrintModal({ isOpen, onClose, document: doc }) {
  const [letterheadId, setLetterheadId] = useState('external')
  const [exporting, setExporting] = useState(false)
  const [error, setError] = useState('')

  if (!isOpen || !doc) return null

  async function handleExport() {
    setError('')
    setExporting(true)
    try {
      const name = `وثيقة-${doc.license_number || doc.id}.pdf`
      await exportPdf(name)
    } catch (err) {
      setError('تعذّر تصدير الملف، حاول مرة تانية')
      console.error(err)
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-charcoal-900/70 z-50 flex flex-col print:static print:bg-transparent">
      <div className="bg-white border-b border-golden-wheat-200 px-4 py-3 flex flex-wrap items-center gap-3 print:hidden">
        <h2 className="font-bold text-pineal-900 text-lg ml-auto">
          معاينة الطباعة
        </h2>

        <select
          value={letterheadId}
          onChange={(e) => setLetterheadId(e.target.value)}
          className="px-3 py-2 rounded-lg border border-charcoal-200 bg-white text-sm outline-none focus:border-pineal-500"
        >
          {Object.values(LETTERHEADS).map((lh) => (
            <option key={lh.id} value={lh.id}>
              {lh.label}
            </option>
          ))}
        </select>

        <button
          onClick={printDocument}
          disabled={exporting}
          className="bg-pineal-700 hover:bg-pineal-900 text-golden-wheat-50 font-semibold px-5 py-2 rounded-lg text-sm transition disabled:opacity-60"
        >
          🖨️ طباعة
        </button>

        <button
          onClick={handleExport}
          disabled={exporting}
          className="bg-umber-500 hover:bg-umber-700 text-white font-semibold px-5 py-2 rounded-lg text-sm transition disabled:opacity-60"
        >
          {exporting ? 'جارٍ التصدير...' : '⬇ تصدير PDF'}
        </button>

        <button
          onClick={onClose}
          disabled={exporting}
          className="bg-golden-wheat-100 hover:bg-golden-wheat-200 text-charcoal-700 font-medium px-5 py-2 rounded-lg text-sm transition"
        >
          إغلاق
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border-b border-red-200 text-red-700 px-4 py-2 text-sm print:hidden">
          {error}
        </div>
      )}

      <div className="flex-1 overflow-auto bg-charcoal-500 p-6 print:p-0 print:bg-white print:overflow-visible">
        <PrintableDocument document={doc} letterheadId={letterheadId} />
      </div>
    </div>
  )
}