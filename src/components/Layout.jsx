// import { Outlet } from 'react-router-dom'
// import Topbar from './Topbar'
// import Sidebar from './Sidebar'
// import BottomNav from './BottomNav'

// export default function Layout() {
//   return (
//     <div className="min-h-screen bg-golden-wheat-50">
//       <Topbar />
//       <div className="flex">
//         <Sidebar />
//         <main className="flex-1 p-4 md:p-6 pb-24 md:pb-6 min-w-0">
//           <Outlet />
//         </main>
//       </div>
//       <BottomNav />
//     </div>
//   )
// }

import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import BottomNav from './BottomNav'
import MobileHeader from './MobileHeader'

export default function Layout() {
  return (
    <div className="min-h-screen bg-golden-wheat-50 flex">
      {/* Sidebar — ديسكتوب */}
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        {/* هيدر — موبايل فقط */}
        <MobileHeader />

        <main className="flex-1 p-4 md:p-8 pb-24 md:pb-8">
          <Outlet />
        </main>
      </div>

      {/* شريط سفلي — موبايل */}
      <BottomNav />
    </div>
  )
}