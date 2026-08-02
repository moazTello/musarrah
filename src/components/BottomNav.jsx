import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getNavItems } from '../utils/navigation'

export default function BottomNav() {
  const { role } = useAuth()
  const items = getNavItems(role)

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-golden-wheat-200 flex z-40">
      {items.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          end
          className={({ isActive }) =>
            `flex-1 text-center py-4 text-sm font-medium transition ${
              isActive
                ? 'text-pineal-700 border-t-2 border-pineal-700 -mt-px'
                : 'text-charcoal-400'
            }`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}