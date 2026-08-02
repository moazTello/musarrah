export default function FilterTabs({ tabs, active, onChange }) {
  return (
    <div className="inline-flex gap-1 bg-golden-wheat-100 p-1 rounded-xl mb-4">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
            active === tab.value
              ? 'bg-white text-pineal-700 shadow-sm'
              : 'text-charcoal-500 hover:text-charcoal-700'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}