import { useAuth } from '../context/AuthContext'
import { ASSETS } from '../utils/assets'

export default function MobileHeader() {
  const { logout } = useAuth()

  return (
    <header className="md:hidden bg-pineal-900 text-golden-wheat-50 h-14 flex items-center justify-between px-4 sticky top-0 z-30">
      <div className="flex items-center gap-2">
        <img src={ASSETS.logo} alt="" className="w-8 h-8 object-contain" />
        <span className="font-bold text-lg">مُصرَّح</span>
      </div>
      <button
        onClick={logout}
        className="text-golden-wheat-200 text-sm hover:text-white transition"
      >
        خروج
      </button>
    </header>
  )
}