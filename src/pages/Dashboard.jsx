import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getDashboardStats } from '../api/dashboard'
import { useAuth } from '../context/AuthContext'
import { formatDate } from '../utils/format'
import StatCard from '../components/StatCard'
import { IconRadar, IconAlert, IconClock, IconDoc } from '../components/icons'

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getDashboardStats()
      .then(setStats)
      .catch(() => setStats(null))
      .finally(() => setLoading(false))
  }, [])

  // تحية حسب الوقت
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'صباح الخير' : hour < 18 ? 'مساء الخير' : 'مساء الخير'

  return (
    <div>
      {/* رأس الصفحة */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-pineal-900">
            {greeting}، {user?.first_name} {user?.last_name}
          </h1>
          <p className="text-charcoal-500 text-sm mt-1">
            {formatDate(new Date().toISOString())}
          </p>
        </div>
        <button
          onClick={() => navigate('/documents/new')}
          className="bg-pineal-700 hover:bg-pineal-900 text-golden-wheat-50 font-semibold px-5 py-3 rounded-lg transition"
        >
          + إصدار تصريح
        </button>
      </div>

      {/* الكروت */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          label="إجمالي التصاريح"
          value={stats?.totalDocuments ?? 0}
          icon={IconDoc}
          accent="pineal"
          loading={loading}
        />
        <StatCard
          label="ينتهي خلال ٣٠ يوماً"
          value={stats?.expiringSoon ?? 0}
          icon={IconClock}
          accent="amber"
          loading={loading}
        />
        <StatCard
          label="تصاريح منتهية"
          value={stats?.expired ?? 0}
          icon={IconAlert}
          accent="umber"
          loading={loading}
        />
        <StatCard
          label="جولات التفتيش"
          value={stats?.totalInspections ?? 0}
          icon={IconRadar}
          accent="charcoal"
          loading={loading}
        />
        <StatCard
          label="جولات مفتوحة"
          value={stats?.openInspections ?? 0}
          icon={IconClock}
          accent="green"
          loading={loading}
        />
      </div>

      {/* منطقة فارغة للنشاط لاحقاً */}
      <div className="bg-white rounded-2xl border border-golden-wheat-200 shadow-sm mt-6 p-12 text-center">
        <div className="text-charcoal-400">
          آخر النشاطات ستظهر هنا
        </div>
      </div>
    </div>
  )
}