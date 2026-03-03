const API_BASE = 'http://localhost:8001';

function getToken() {
  return localStorage.getItem('hrms_token');
}

async function fetchAPI(endpoint, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  const token = getToken();
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${endpoint}`, { headers, ...options });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    const msg = Array.isArray(err.detail)
      ? err.detail.map((d) => d.msg || JSON.stringify(d)).join(', ')
      : (err.detail || res.statusText);
    throw new Error(msg);
  }
  return res.json();
}

export const api = {
  auth: {
    login: (email, password) =>
      fetchAPI('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
    signup: (name, email, password, role = 'employee') =>
      fetchAPI('/api/auth/signup', { method: 'POST', body: JSON.stringify({ name, email, password, role }) }),
  },
  dashboard: {
    get: () => fetchAPI('/api/dashboard/'),
  },
  departments: {
    list: () => fetchAPI('/api/departments/'),
    create: (data) => fetchAPI('/api/departments/', { method: 'POST', body: JSON.stringify(data) }),
    get: (id) => fetchAPI(`/api/departments/${id}`),
    update: (id, data) => fetchAPI(`/api/departments/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/api/departments/${id}`, { method: 'DELETE' }),
  },
  employees: {
    list: () => fetchAPI('/api/employees/'),
    create: (data) => fetchAPI('/api/employees/', { method: 'POST', body: JSON.stringify(data) }),
    get: (id) => fetchAPI(`/api/employees/${id}`),
    update: (id, data) => fetchAPI(`/api/employees/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/api/employees/${id}`, { method: 'DELETE' }),
  },
  attendance: {
    list: () => fetchAPI('/api/attendance/'),
    report: (employeeId, month) =>
      fetchAPI(`/api/attendance/report?${employeeId ? `employee_id=${employeeId}` : ''}${month ? `&month=${month}` : ''}`),
    checkin: (employeeId, lat, lng) =>
      fetchAPI('/api/attendance/checkin', { method: 'POST', body: JSON.stringify({ employee_id: employeeId, latitude: lat, longitude: lng }) }),
    checkout: (employeeId, lat, lng) =>
      fetchAPI('/api/attendance/checkout', { method: 'POST', body: JSON.stringify({ employee_id: employeeId, latitude: lat, longitude: lng }) }),
    create: (data) => fetchAPI('/api/attendance/', { method: 'POST', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/api/attendance/${id}`, { method: 'DELETE' }),
  },
  leave: {
    list: () => fetchAPI('/api/leave/'),
    history: (employeeId) => fetchAPI(`/api/leave/history?employee_id=${employeeId || ''}`),
    apply: (data) => fetchAPI('/api/leave/apply', { method: 'POST', body: JSON.stringify(data) }),
    approve: (id, status = 'approved') =>
      fetchAPI(`/api/leave/${id}/approve?status=${status}`, { method: 'PUT' }),
    update: (id, data) => fetchAPI(`/api/leave/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/api/leave/${id}`, { method: 'DELETE' }),
  },
  payroll: {
    list: () => fetchAPI('/api/payroll/'),
    create: (data) => fetchAPI('/api/payroll/', { method: 'POST', body: JSON.stringify(data) }),
    get: (id) => fetchAPI(`/api/payroll/${id}`),
    delete: (id) => fetchAPI(`/api/payroll/${id}`, { method: 'DELETE' }),
  },
  jobs: {
    list: () => fetchAPI('/api/jobs/'),
    create: (data) => fetchAPI('/api/jobs/', { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => fetchAPI(`/api/jobs/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/api/jobs/${id}`, { method: 'DELETE' }),
  },
  settings: {
    list: () => fetchAPI('/api/settings/'),
    save: (data) => fetchAPI('/api/settings/', { method: 'POST', body: JSON.stringify(data) }),
  },
  officeLocations: {
    list: () => fetchAPI('/api/office-locations/'),
    create: (data) => fetchAPI('/api/office-locations/', { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => fetchAPI(`/api/office-locations/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/api/office-locations/${id}`, { method: 'DELETE' }),
  },
  shifts: {
    list: () => fetchAPI('/api/shifts/'),
    create: (data) => fetchAPI('/api/shifts/', { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => fetchAPI(`/api/shifts/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/api/shifts/${id}`, { method: 'DELETE' }),
  },
  overtime: {
    list: (params) => fetchAPI(`/api/overtime/?${new URLSearchParams(params || {}).toString()}`),
    create: (data) => fetchAPI('/api/overtime/', { method: 'POST', body: JSON.stringify(data) }),
    approve: (id, status) => fetchAPI(`/api/overtime/${id}/approve?status=${status}`, { method: 'PUT' }),
    delete: (id) => fetchAPI(`/api/overtime/${id}`, { method: 'DELETE' }),
  },
  expenses: {
    list: (params) => fetchAPI(`/api/expenses/?${new URLSearchParams(params || {}).toString()}`),
    create: (data) => fetchAPI('/api/expenses/', { method: 'POST', body: JSON.stringify(data) }),
    approve: (id, status) => fetchAPI(`/api/expenses/${id}/approve?status=${status}`, { method: 'PUT' }),
    delete: (id) => fetchAPI(`/api/expenses/${id}`, { method: 'DELETE' }),
  },
  siteVisits: {
    list: (params) => fetchAPI(`/api/site-visits/?${new URLSearchParams(params || {}).toString()}`),
    create: (data) => fetchAPI('/api/site-visits/', { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => fetchAPI(`/api/site-visits/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/api/site-visits/${id}`, { method: 'DELETE' }),
  },
  applicants: {
    list: (params) => fetchAPI(`/api/applicants/?${new URLSearchParams(params || {}).toString()}`),
    create: (data) => fetchAPI('/api/applicants/', { method: 'POST', body: JSON.stringify(data) }),
    updateStatus: (id, status) => fetchAPI(`/api/applicants/${id}/status?status=${encodeURIComponent(status)}`, { method: 'PUT' }),
    hire: (id, employeeId) => fetchAPI(`/api/applicants/${id}/hire?employee_id=${employeeId}`, { method: 'POST' }),
    delete: (id) => fetchAPI(`/api/applicants/${id}`, { method: 'DELETE' }),
  },
  leaveTypes: {
    list: () => fetchAPI('/api/leave-types/'),
    create: (data) => fetchAPI('/api/leave-types/', { method: 'POST', body: JSON.stringify(data) }),
    get: (id) => fetchAPI(`/api/leave-types/${id}`),
    update: (id, data) => fetchAPI(`/api/leave-types/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/api/leave-types/${id}`, { method: 'DELETE' }),
  },
  designations: {
    list: () => fetchAPI('/api/designations/'),
    create: (data) => fetchAPI('/api/designations/', { method: 'POST', body: JSON.stringify(data) }),
    get: (id) => fetchAPI(`/api/designations/${id}`),
    update: (id, data) => fetchAPI(`/api/designations/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/api/designations/${id}`, { method: 'DELETE' }),
  },
  employmentTypes: {
    list: () => fetchAPI('/api/employment-types/'),
    create: (data) => fetchAPI('/api/employment-types/', { method: 'POST', body: JSON.stringify(data) }),
    get: (id) => fetchAPI(`/api/employment-types/${id}`),
    update: (id, data) => fetchAPI(`/api/employment-types/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/api/employment-types/${id}`, { method: 'DELETE' }),
  },
  expenseCategories: {
    list: () => fetchAPI('/api/expense-categories/'),
    create: (data) => fetchAPI('/api/expense-categories/', { method: 'POST', body: JSON.stringify(data) }),
    get: (id) => fetchAPI(`/api/expense-categories/${id}`),
    update: (id, data) => fetchAPI(`/api/expense-categories/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/api/expense-categories/${id}`, { method: 'DELETE' }),
  },
  branches: {
    list: () => fetchAPI('/api/branches/'),
    create: (data) => fetchAPI('/api/branches/', { method: 'POST', body: JSON.stringify(data) }),
    get: (id) => fetchAPI(`/api/branches/${id}`),
    update: (id, data) => fetchAPI(`/api/branches/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/api/branches/${id}`, { method: 'DELETE' }),
  },
  geofences: {
    list: () => fetchAPI('/api/geofences/'),
    create: (data) => fetchAPI('/api/geofences/', { method: 'POST', body: JSON.stringify(data) }),
    get: (id) => fetchAPI(`/api/geofences/${id}`),
    update: (id, data) => fetchAPI(`/api/geofences/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/api/geofences/${id}`, { method: 'DELETE' }),
  },
  announcements: {
    list: () => fetchAPI('/api/announcements/'),
    create: (data) => fetchAPI('/api/announcements/', { method: 'POST', body: JSON.stringify(data) }),
    get: (id) => fetchAPI(`/api/announcements/${id}`),
    update: (id, data) => fetchAPI(`/api/announcements/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/api/announcements/${id}`, { method: 'DELETE' }),
  },
  roles: {
    list: () => fetchAPI('/api/roles/'),
    create: (data) => fetchAPI('/api/roles/', { method: 'POST', body: JSON.stringify(data) }),
    get: (id) => fetchAPI(`/api/roles/${id}`),
    update: (id, data) => fetchAPI(`/api/roles/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/api/roles/${id}`, { method: 'DELETE' }),
    permissions: {
      list: () => fetchAPI('/api/roles/permissions/all'),
      create: (data) => fetchAPI('/api/roles/permissions', { method: 'POST', body: JSON.stringify(data) }),
      update: (id, data) => fetchAPI(`/api/roles/permissions/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
      delete: (id) => fetchAPI(`/api/roles/permissions/${id}`, { method: 'DELETE' }),
    },
    updatePermissions: (id, permissionIds) =>
      fetchAPI(`/api/roles/${id}/permissions`, { method: 'PUT', body: JSON.stringify({ permission_ids: permissionIds }) }),
  },
  salaryComponents: {
    list: (category) => fetchAPI(`/api/salary-components/${category ? `?category=${category}` : ''}`),
    create: (data) => fetchAPI('/api/salary-components/', { method: 'POST', body: JSON.stringify(data) }),
    get: (id) => fetchAPI(`/api/salary-components/${id}`),
    update: (id, data) => fetchAPI(`/api/salary-components/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/api/salary-components/${id}`, { method: 'DELETE' }),
  },
  overtimeSettings: {
    list: () => fetchAPI('/api/overtime-settings/'),
    create: (data) => fetchAPI('/api/overtime-settings/', { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => fetchAPI(`/api/overtime-settings/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/api/overtime-settings/${id}`, { method: 'DELETE' }),
  },
  statutorySettings: {
    list: () => fetchAPI('/api/statutory-settings/'),
    get: (type) => fetchAPI(`/api/statutory-settings/${type}`),
    create: (data) => fetchAPI('/api/statutory-settings/', { method: 'POST', body: JSON.stringify(data) }),
    update: (type, data) => fetchAPI(`/api/statutory-settings/${type}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (type) => fetchAPI(`/api/statutory-settings/${type}`, { method: 'DELETE' }),
  },
  salaryBreakups: {
    list: (params) => fetchAPI(`/api/salary-breakups/?${new URLSearchParams(params || {}).toString()}`),
    create: (data) => fetchAPI('/api/salary-breakups/', { method: 'POST', body: JSON.stringify(data) }),
    get: (id) => fetchAPI(`/api/salary-breakups/${id}`),
    update: (id, data) => fetchAPI(`/api/salary-breakups/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/api/salary-breakups/${id}`, { method: 'DELETE' }),
  },
  salaryHolds: {
    list: (params) => fetchAPI(`/api/salary-holds/?${new URLSearchParams(params || {}).toString()}`),
    create: (data) => fetchAPI('/api/salary-holds/', { method: 'POST', body: JSON.stringify(data) }),
    get: (id) => fetchAPI(`/api/salary-holds/${id}`),
    update: (id, data) => fetchAPI(`/api/salary-holds/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/api/salary-holds/${id}`, { method: 'DELETE' }),
  },
  payslips: {
    list: (params) => fetchAPI(`/api/payslips/?${new URLSearchParams(params || {}).toString()}`),
    create: (data) => fetchAPI('/api/payslips/', { method: 'POST', body: JSON.stringify(data) }),
    get: (id) => fetchAPI(`/api/payslips/${id}`),
    update: (id, data) => fetchAPI(`/api/payslips/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/api/payslips/${id}`, { method: 'DELETE' }),
  },
  assetCategories: {
    list: () => fetchAPI('/api/asset-categories/'),
    create: (data) => fetchAPI('/api/asset-categories/', { method: 'POST', body: JSON.stringify(data) }),
    get: (id) => fetchAPI(`/api/asset-categories/${id}`),
    update: (id, data) => fetchAPI(`/api/asset-categories/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/api/asset-categories/${id}`, { method: 'DELETE' }),
  },
  assets: {
    list: (params) => fetchAPI(`/api/assets/?${new URLSearchParams(params || {}).toString()}`),
    create: (data) => fetchAPI('/api/assets/', { method: 'POST', body: JSON.stringify(data) }),
    get: (id) => fetchAPI(`/api/assets/${id}`),
    update: (id, data) => fetchAPI(`/api/assets/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/api/assets/${id}`, { method: 'DELETE' }),
  },
  assetAllocations: {
    list: (params) => fetchAPI(`/api/asset-allocations/?${new URLSearchParams(params || {}).toString()}`),
    create: (data) => fetchAPI('/api/asset-allocations/', { method: 'POST', body: JSON.stringify(data) }),
    get: (id) => fetchAPI(`/api/asset-allocations/${id}`),
    update: (id, data) => fetchAPI(`/api/asset-allocations/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/api/asset-allocations/${id}`, { method: 'DELETE' }),
  },
  monthlyPay: {
    summary: (year) => fetchAPI(`/api/monthly-pay/?year=${year}`),
  },
  reports: {
    attendanceExcel: async (month, employeeId) => {
      const url = `${API_BASE}/api/reports/attendance/excel?month=${month}${employeeId ? `&employee_id=${employeeId}` : ''}`;
      const res = await fetch(url, { headers: { Authorization: `Bearer ${getToken()}` } });
      if (!res.ok) throw new Error('Export failed');
      const blob = await res.blob();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `attendance_${month}.xlsx`;
      a.click();
      URL.revokeObjectURL(a.href);
    },
    payrollExcel: async (month) => {
      const res = await fetch(`${API_BASE}/api/reports/payroll/excel?month=${month}`, { headers: { Authorization: `Bearer ${getToken()}` } });
      if (!res.ok) throw new Error('Export failed');
      const blob = await res.blob();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `payroll_${month}.xlsx`;
      a.click();
      URL.revokeObjectURL(a.href);
    },
    employeesExcel: async () => {
      const res = await fetch(`${API_BASE}/api/reports/employees/excel`, { headers: { Authorization: `Bearer ${getToken()}` } });
      if (!res.ok) throw new Error('Export failed');
      const blob = await res.blob();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'employees.xlsx';
      a.click();
      URL.revokeObjectURL(a.href);
    },
  },
};
