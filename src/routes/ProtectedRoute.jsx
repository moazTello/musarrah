import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getHomeRoute, hasPermission } from '../utils/roles'

export default function ProtectedRoute({ children, requiredPermission }) {
  const { isAuthenticated, role, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-golden-wheat-100">
        <p className="text-charcoal-500">جارٍ التحميل...</p>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (requiredPermission && !hasPermission(role, requiredPermission)) {
    return <Navigate to={getHomeRoute(role)} replace />
  }

  return children
}