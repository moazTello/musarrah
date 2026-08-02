export default function Spinner({ text = 'جارٍ التحميل...' }) {
  return (
    <div className="flex items-center justify-center gap-3 py-12 text-charcoal-500">
      <div className="w-6 h-6 border-3 border-pineal-200 border-t-pineal-700 rounded-full animate-spin" />
      <span>{text}</span>
    </div>
  )
}