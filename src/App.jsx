import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import { getHomeRoute } from './utils/roles'
import { PERMISSIONS } from './utils/roles'

import ProtectedRoute from './routes/ProtectedRoute'
import Layout from './components/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AdminDashboard from './pages/AdminDashboard'
import Documents from './pages/Documents'
import Inspections from './pages/Inspections'
import DocumentForm from './pages/DocumentForm'
import DocumentDetails from './pages/DocumentDetails'
import InspectionsHistory from './pages/InspectionsHistory'

export default function App() {
  const { isAuthenticated, role } = useAuth()

  return (
    <Routes>
      <Route
        path="/login"
        element={
          isAuthenticated ? <Navigate to={getHomeRoute(role)} replace /> : <Login />
        }
      />

      <Route element={<Layout />}>
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute requiredPermission={PERMISSIONS.VIEW_DASHBOARD}>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredPermission={PERMISSIONS.MANAGE_USERS}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/documents"
          element={
            <ProtectedRoute requiredPermission={PERMISSIONS.MANAGE_DOCUMENTS}>
              <Documents />
            </ProtectedRoute>
          }
        />
        <Route
          path="/documents/new"
          element={
            <ProtectedRoute requiredPermission={PERMISSIONS.MANAGE_DOCUMENTS}>
              <DocumentForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/documents/:id"
          element={
            <ProtectedRoute requiredPermission={PERMISSIONS.MANAGE_DOCUMENTS}>
              <DocumentDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/documents/:id/edit"
          element={
            <ProtectedRoute requiredPermission={PERMISSIONS.MANAGE_DOCUMENTS}>
              <DocumentForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/inspections"
          element={
            <ProtectedRoute requiredPermission={PERMISSIONS.INSPECT}>
              <Inspections />
            </ProtectedRoute>
          }
        />
        <Route
          path="/inspections/history"
          element={
            <ProtectedRoute requiredPermission={PERMISSIONS.INSPECT}>
              <InspectionsHistory />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route
        path="/"
        element={
          <Navigate to={isAuthenticated ? getHomeRoute(role) : '/login'} replace />
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}