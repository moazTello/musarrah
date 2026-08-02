export default function SearchBar({ value, onChange, placeholder = 'بحث...' }) {
  return (
    <div className="relative mb-4">
      {/* أيقونة البحث */}
      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-charcoal-300 pointer-events-none">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.3-4.3" />
        </svg>
      </span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pr-11 pl-4 py-3 rounded-xl border border-golden-wheat-200 bg-white focus:border-pineal-500 focus:ring-2 focus:ring-pineal-100 outline-none transition text-sm"
      />
    </div>
  )
}