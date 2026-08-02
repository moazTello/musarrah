// الأدوار الأربعة
export const ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  EMPLOYEE: 'employee',
  INSPECTOR: 'inspector',
}

// الصلاحيات — كل صفحة/إجراء مربوط بصلاحية مو بدور
export const PERMISSIONS = {
  VIEW_DASHBOARD: 'view_dashboard',   // لوحة المؤشرات
  MANAGE_DOCUMENTS: 'manage_documents', // إصدار/تعديل التصاريح
  INSPECT: 'inspect',                 // فحص QR
  MANAGE_USERS: 'manage_users',       // إدارة المستخدمين
  VIEW_INSPECTION_INFO: 'view_inspection_info', // مشاهدة مين فحص التصريح
}

// أي دور عندو أي صلاحيات
const ROLE_PERMISSIONS = {
  [ROLES.ADMIN]: [
    PERMISSIONS.VIEW_DASHBOARD,
    PERMISSIONS.MANAGE_DOCUMENTS,
    PERMISSIONS.INSPECT,
    PERMISSIONS.MANAGE_USERS,
    PERMISSIONS.VIEW_INSPECTION_INFO,
  ],
  [ROLES.MANAGER]: [
    PERMISSIONS.VIEW_DASHBOARD,
    PERMISSIONS.MANAGE_USERS,
    // بيشاهد التصاريح والتفتيش بس ما بيصدر ولا بيفحص
  ],
  [ROLES.EMPLOYEE]: [
    PERMISSIONS.VIEW_DASHBOARD,
    PERMISSIONS.MANAGE_DOCUMENTS,
    PERMISSIONS.INSPECT,
  ],
  [ROLES.INSPECTOR]: [
    PERMISSIONS.INSPECT,
  ],
}

// هل هذا الدور عندو هذه الصلاحية؟
export function hasPermission(role, permission) {
  const perms = ROLE_PERMISSIONS[role] || []
  return perms.includes(permission)
}

// اسم الدور بالعربي (زي الصور)
export const ROLE_LABELS = {
  [ROLES.ADMIN]: 'مدير المنظومة',
  [ROLES.MANAGER]: 'مدير',
  [ROLES.EMPLOYEE]: 'موظف إصدار',
  [ROLES.INSPECTOR]: 'مفتّش',
}

export function getHomeRoute(role) {
  switch (role) {
    case ROLES.ADMIN:
    case ROLES.EMPLOYEE:
      return '/dashboard'
    case ROLES.MANAGER:
      return '/admin'        // المدير → المستخدمون مباشرة
    case ROLES.INSPECTOR:
      return '/inspections'
    default:
      return '/login'
  }
}