import { useAuth } from "../context/AuthContext";
// import { ROLE_LABELS } from "../utils/navigation";
import { ROLE_LABELS } from '../utils/roles'
export default function Topbar() {
  const { user, logout } = useAuth();

  return (
    <header className="bg-pineal-700 text-golden-wheat-50 h-16 flex items-center justify-between px-4 md:px-6 shadow-md sticky top-0 z-30">
      <div className="text-lg md:text-xl font-bold">مُصَرَّح</div>
      <div className="flex items-center gap-3 md:gap-4">
        <div className="text-left">
          <div className="text-sm font-medium hidden sm:block">
            {user?.full_name}
          </div>
          <div className="text-xs text-golden-wheat-200">
            {ROLE_LABELS[user?.role] || user?.role}
          </div>
        </div>
        <button
          onClick={logout}
          className="bg-umber-500 hover:bg-umber-700 text-white text-sm px-3 md:px-4 py-2 rounded-lg transition"
        >
          خروج
        </button>
      </div>
    </header>
  );
}
