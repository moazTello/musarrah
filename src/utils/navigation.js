import { PERMISSIONS, hasPermission } from './roles'

const ALL_NAV_ITEMS = [
  { label: 'لوحة المؤشرات', path: '/dashboard', permission: PERMISSIONS.VIEW_DASHBOARD },
  { label: 'التصاريح', path: '/documents', permission: PERMISSIONS.MANAGE_DOCUMENTS },
  { label: 'التفتيش', path: '/inspections', permission: PERMISSIONS.INSPECT },
  { label: 'المستخدمون', path: '/admin', permission: PERMISSIONS.MANAGE_USERS },
]

export function getNavItems(role) {
  return ALL_NAV_ITEMS.filter((item) => hasPermission(role, item.permission))
}