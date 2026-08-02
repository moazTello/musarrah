// import { NavLink } from 'react-router-dom'
// import { useAuth } from '../context/AuthContext'
// import { getNavItems } from '../utils/navigation'

// export default function Sidebar() {
//   const { role } = useAuth()
//   const items = getNavItems(role)

//   return (
//     <aside className="hidden md:block w-60 bg-white border-l border-golden-wheat-200 min-h-[calc(100vh-4rem)] p-4 shrink-0">
//       <nav className="flex flex-col gap-2">
//         {items.map((item) => (
//           <NavLink
//             key={item.path}
//             to={item.path}
//             className={({ isActive }) =>
//               `px-4 py-3 rounded-lg font-medium transition ${
//                 isActive
//                   ? 'bg-pineal-700 text-golden-wheat-50'
//                   : 'text-charcoal-700 hover:bg-golden-wheat-100'
//               }`
//             }
//           >
//             {item.label}
//           </NavLink>
//         ))}
//       </nav>
//     </aside>
//   )
// }

import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getNavItems } from '../utils/navigation'
import { ROLE_LABELS } from '../utils/roles'
import { ASSETS } from '../utils/assets'

export default function Sidebar() {
  const { user, role, logout } = useAuth()
  const items = getNavItems(role)

  // أول حرفين من الاسم للأفاتار
  const initials = `${user?.first_name?.[0] || ''}${user?.last_name?.[0] || ''}`

  return (
    <aside className="hidden md:flex flex-col w-64 shrink-0 bg-pineal-900 text-golden-wheat-50 min-h-screen sticky top-0 overflow-hidden">
      {/* النقشة كخلفية خفيفة */}
      <div
        className="absolute inset-0 opacity-50 pointer-events-none bg-repeat"
        style={{ backgroundImage: `url(${ASSETS.pattern})`, backgroundSize: '300px' }}
      />

      {/* المحتوى فوق النقشة */}
      <div className="relative flex flex-col h-full">
        {/* اللوغو والاسم */}
        <div className="px-6 py-6 text-center border-b border-white/10">
          <img src={ASSETS.logo} alt="" className="w-14 h-14 mx-auto mb-2 object-contain" />
          <div className="text-2xl font-bold">مُصرَّح</div>
          <div className="text-golden-wheat-300 text-xs mt-1">محافظة دمشق</div>
        </div>

        {/* عنوان القائمة */}
        <div className="px-6 pt-5 pb-2 text-golden-wheat-300 text-xs font-medium">
          القائمة
        </div>

        {/* الروابط */}
        <nav className="flex-1 px-3 flex flex-col gap-1">
          {items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `px-4 py-3 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? 'bg-white/15 text-white'
                    : 'text-golden-wheat-100 hover:bg-white/10'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* معلومات المستخدم تحت */}
        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-golden-wheat-500 text-pineal-900 flex items-center justify-center text-sm font-bold shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-medium truncate">{user?.full_name}</div>
              <div className="text-golden-wheat-300 text-xs">{ROLE_LABELS[role]}</div>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full text-golden-wheat-200 hover:bg-white/10 text-sm py-2 rounded-lg transition"
          >
            تسجيل الخروج
          </button>
          <div className="text-golden-wheat-300/60 text-[10px] text-center mt-3">
            النسخة 5.0 · طراز دُور
          </div>
        </div>
      </div>
    </aside>
  )
}