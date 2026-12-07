/**
 * Role-Based Access Control (RBAC) Permission Matrix
 * Controls which Admin Panel modules and actions each CA Firm role can access.
 */

export const ROLE_PERMISSIONS = {
  'Super Admin': {
    label: 'Super Admin (Managing Partner)',
    modules: ['dashboard', 'cms', 'compliance', 'leads', 'clients', 'careers', 'settings'],
    canManageUsers: true,
    canDeleteRecords: true,
    description: 'Full access across all website CMS, CRM, Client Vault, Team Users & Security Settings.',
  },
  Partner: {
    label: 'Partner',
    modules: ['dashboard', 'cms', 'compliance', 'leads', 'clients', 'careers'],
    canManageUsers: false,
    canDeleteRecords: true,
    description: 'Manage Leads CRM, Client Document Vault, Website CMS, Compliance & Careers (No Global/Security Settings).',
  },
  'Staff / Article': {
    label: 'Staff / Article Trainee',
    modules: ['dashboard', 'compliance', 'clients'],
    canManageUsers: false,
    canDeleteRecords: false,
    description: 'Update Statutory Due Dates, Upload Client Vault Documents & Checklists only.',
  },
  'Content Editor': {
    label: 'Content Editor',
    modules: ['dashboard', 'cms', 'compliance'],
    canManageUsers: false,
    canDeleteRecords: false,
    description: 'Manage Website CMS, Articles, Newsletters & Regulatory Updates only (No Client Vault or Leads).',
  },
};

export function hasModuleAccess(role, moduleKey) {
  const config = ROLE_PERMISSIONS[role];
  if (!config) return false;
  return config.modules.includes(moduleKey);
}

export function getModuleKeyFromPath(pathname) {
  const parts = pathname.split('/').filter(Boolean); // e.g. ['admin', 'clients']
  return parts[1] || 'dashboard';
}
