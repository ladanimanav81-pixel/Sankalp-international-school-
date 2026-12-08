// Role-Based Access Control (RBAC) Configuration
export const ROLES = {
  principal: {
    label: 'Director / Principal',
    permissions: ['dashboard', 'attendance', 'students', 'teachers', 'fees', 'notices', 'whatsapp', 'antiban']
  },
  accountant: {
    label: 'Admin / Accountant',
    permissions: ['fees', 'notices', 'whatsapp', 'antiban', 'students']
  },
  teacher: {
    label: 'Class Teacher',
    permissions: ['attendance', 'students']
  }
};

export function canAccessModule(role, moduleKey) {
  return ROLES[role]?.permissions.includes(moduleKey) ?? false;
}
