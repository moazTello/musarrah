export default function StatCard({ label, value, icon, accent = 'pineal', loading }) {
  // ألوان الأيقونة حسب النوع
  const accents = {
    pineal: 'bg-pineal-100 text-pineal-700',
    umber: 'bg-umber-100 text-umber-500',
    amber: 'bg-amber-100 text-amber-700',
    charcoal: 'bg-charcoal-100 text-charcoal-700',
    green: 'bg-green-100 text-green-700',
  }

  return (
    <div className="bg-white rounded-2xl border border-golden-wheat-200 shadow-sm p-5 relative overflow-hidden">
      {/* شريط علوي ملوّن رفيع */}
      <div className={`absolute top-0 inset-x-0 h-1 ${accents[accent]?.split(' ')[0] || 'bg-pineal-100'}`} />

      {/* الأيقونة بالزاوية */}
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-6 ${accents[accent] || accents.pineal}`}>
        {icon}
      </div>

      {/* الرقم */}
      <div className="text-4xl font-bold text-pineal-900 mb-1">
        {loading ? (
          <span className="inline-block w-12 h-9 bg-golden-wheat-100 rounded animate-pulse" />
        ) : (
          value
        )}
      </div>

      {/* العنوان */}
      <div className="text-charcoal-500 text-sm">{label}</div>
    </div>
  )
}