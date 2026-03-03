import { useState, useEffect } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import GlobalStyles from "./components/GlobalStyles";
import Sidebar from "./components/Sidebar";
import NotificationsPanel from "./components/NotificationsPanel";
import UserMenu from "./components/UserMenu";
import { INITIAL_EMPLOYEES, INITIAL_LEAVES, INITIAL_JOBS } from "./data/mockData";
import { api } from "./api";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Preboarding from "./pages/Preboarding";
import EmployeeOnboarding from "./pages/EmployeeOnboarding";
import Attendance from "./pages/Attendance";
import Leave from "./pages/Leave";
import LeaveApprovals from "./pages/LeaveApprovals";
import Holiday from "./pages/Holiday";
import LeaveAdjustment from "./pages/LeaveAdjustment";
import LeavePlans from "./pages/LeavePlans";
import Payroll from "./pages/Payroll";
import SalaryComponents from "./pages/SalaryComponents";
import StatutoryComponents from "./pages/StatutoryComponents";
import SalaryBreakup from "./pages/SalaryBreakup";
import MonthlyPay from "./pages/MonthlyPay";
import SalaryOnHold from "./pages/SalaryOnHold";
import AttendanceReport from "./pages/AttendanceReport";
import OrganizationSetup from "./pages/OrganizationSetup";
import RolesPermissions from "./pages/RolesPermissions";
import LeaveReport from "./pages/LeaveReport";
import ExpenseReport from "./pages/ExpenseReport";
import SiteVisitReport from "./pages/SiteVisitReport";
import EmployeeReport from "./pages/EmployeeReport";
import Payslips from "./pages/Payslips";
import Recruitment from "./pages/Recruitment";
import Settings from "./pages/Settings";
import Expenses from "./pages/Expenses";
import SiteVisits from "./pages/SiteVisits";
import ShiftsOvertime from "./pages/ShiftsOvertime";
import ManageShifts from "./pages/ManageShifts";
import ManageMonthlyShifts from "./pages/ManageMonthlyShifts";
import SetWeeklyOff from "./pages/SetWeeklyOff";
import AssetManagement from "./pages/AssetManagement";
import Announcements from "./pages/Announcements";
import MISReports from "./pages/MISReports";
import AttendanceApproval from "./pages/AttendanceApproval";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Placeholder from "./pages/Placeholder";

const PAGE_LABELS = {
  dashboard: "Dashboard",
  "attendance-view": "Attendance - View",
  "attendance-approval": "Attendance - Approval",
  "attendance-overtime": "Overtime",
  attendance: "Attendance",
  leave: "Leave Tracker",
  "leave-my": "My Leaves",
  "leave-approvals": "Leave Approvals",
  "leave-holiday": "Holiday",
  "leave-adjustment": "Leave Adjustment",
  "leave-plans": "Leave Plans",
  shifts: "Shift Management",
  "shifts-manage": "Manage Shifts",
  "shifts-monthly": "Manage Monthly Shift",
  "shifts-weekly-off": "Set Weekly Off",
  employees: "Employee Management",
  "employees-preboarding": "Preboarding",
  "employees-onboarding": "Employee Onboarding",
  "employees-all": "All Employees",
  recruitment: "Recruitment",
  expenses: "Expense Management",
  "expenses-overview": "Overview",
  "expenses-my": "My Expenses",
  "expenses-approvals": "Expense Approvals",
  sitevisits: "Site Visit",
  assets: "Asset Management",
  "assets-company": "Company Assets",
  "assets-allocate": "Allocate Assets",
  "assets-mapped": "Mapped Assets",
  payroll: "Payroll",
  "payroll-salary-components": "Salary Components",
  "payroll-statutory": "Statutory Components",
  "payroll-breakup": "Salary Breakup",
  "payroll-monthly": "Monthly Pay",
  "payroll-on-hold": "Salary On Hold",
  "payroll-payslips": "My payslips",
  "payroll-settings": "Settings",
  mis: "MIS Reports",
  "mis-attendance": "Attendance",
  "mis-leave": "Leave",
  "mis-expense": "Expense",
  "mis-sitevisit": "Site Visit",
  "mis-employee": "Employee",
  announcements: "Announcements",
  configuration: "Configuration",
  "config-org-setup": "Organization Setup",
  "config-roles": "Roles and Permissions",
  settings: "Configuration",
};

function AuthForms() {
  const [showLogin, setShowLogin] = useState(true);
  return showLogin ? (
    <Login onSwitchToRegister={() => setShowLogin(false)} />
  ) : (
    <Register onSwitchToLogin={() => setShowLogin(true)} />
  );
}

function AppPreviewContent() {
  const { user, loading, logout } = useAuth();
  const [page, setPage] = useState("dashboard");
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);
  const [leaves, setLeaves] = useState(INITIAL_LEAVES);
  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [departments, setDepartments] = useState([]);
  const [apiMode, setApiMode] = useState(false);
  const [settingsData, setSettingsData] = useState({});
  const [dashboardStats, setDashboardStats] = useState(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const refreshFromApi = async () => {
    if (!localStorage.getItem("hrms_token")) return;
    try {
      const [deptData, empData, leaveData, jobData, settingData, stats] = await Promise.all([
        api.departments.list(),
        api.employees.list(),
        api.leave.list(),
        api.jobs.list(),
        api.settings.list(),
        api.dashboard.get().catch(() => null),
      ]);
      setDashboardStats(stats);
      setDepartments(deptData);
      const deptMap = Object.fromEntries(deptData.map((d) => [d.id, d.name]));
      setEmployees(
        empData.map((e) => ({
          id: e.id,
          name: `${e.first_name || ""} ${e.last_name || ""}`.trim(),
          role: e.designation || "",
          dept: deptMap[e.department_id] || "",
          salary: Number(e.salary || 0),
          status: e.status === "active" ? "Active" : "Inactive",
          email: e.email,
          phone: e.phone || "",
          joined: e.joining_date || "",
          department_id: e.department_id,
        }))
      );
      const empNameMap = Object.fromEntries(
        empData.map((e) => [e.id, `${e.first_name || ""} ${e.last_name || ""}`.trim()])
      );
      setLeaves(
        leaveData.map((l) => {
          const days = Math.max(
            1,
            Math.ceil((new Date(l.end_date) - new Date(l.start_date)) / 86400000) + 1
          );
          const st = (l.status || "pending").toLowerCase();
          return {
            id: l.id,
            employeeId: l.employee_id,
            employee: empNameMap[l.employee_id] || "",
            type: l.leave_type,
            from: l.start_date,
            to: l.end_date,
            days,
            status: st.charAt(0).toUpperCase() + st.slice(1),
            reason: l.reason || "",
          };
        })
      );
      setJobs(
        jobData.map((j) => ({
          id: j.id,
          title: j.title,
          dept: j.dept,
          location: j.location,
          applicants: j.applicants || 0,
          status: j.status || "Open",
          posted: j.posted,
          description: j.description || "",
        }))
      );
      setSettingsData(Object.fromEntries(settingData.map((s) => [s.key, s.value])));
      setApiMode(true);
    } catch {
      setApiMode(false);
    }
  };

  const ensureDeptId = async (deptName) => {
    const existing = departments.find((d) => d.name === deptName);
    if (existing) return existing.id;
    const created = await api.departments.create({ name: deptName, description: "" });
    setDepartments((prev) => [...prev, created]);
    return created.id;
  };

  useEffect(() => {
    if (user) refreshFromApi();
  }, [!!user]);

  const pageLabel = PAGE_LABELS[page] || page;
  const pending = leaves.filter((l) => l.status === "Pending" || l.status === "pending").length;

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0f1419",
          color: "#e7edf3",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        Loading...
      </div>
    );
  }

  if (!user) {
    return <AuthForms />;
  }

  const handleNavigate = (pageId) => setPage(pageId);

  const activePageForSidebar = page === "settings" ? "settings" : page;

  return (
    <>
      <GlobalStyles />
      <div className="hrms hrms-otu">
        <Sidebar
          activePage={activePageForSidebar}
          onNavigate={handleNavigate}
          pendingLeaveCount={pending}
          collapsed={sidebarCollapsed}
        />

        <main className="main main-otu">
          <div className="topbar topbar-otu">
            <button
              className="tb-icon-btn tb-hamburger"
              onClick={() => setSidebarCollapsed((c) => !c)}
              title={sidebarCollapsed ? "Show sidebar" : "Hide sidebar"}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" y1="6" x2="14" y2="6" />
                <line x1="4" y1="12" x2="14" y2="12" />
                <line x1="4" y1="18" x2="14" y2="18" />
                <polygon points="18 9 18 15 22 12" fill="currentColor" stroke="none" />
              </svg>
            </button>
            <div className="tb-title">{pageLabel}</div>
            <div
              style={{
                fontSize: 13,
                color: "#6b7280",
                marginRight: "auto",
                marginLeft: 16,
              }}
            >
              HR PLUS · {new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" })}
            </div>
            {apiMode && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "6px 12px",
                  borderRadius: 6,
                  background: "rgba(34, 197, 94, 0.1)",
                  color: "#16a34a",
                  fontSize: 12,
                  fontWeight: 600,
                }}
              >
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "currentColor" }} />
                Connected
              </div>
            )}
            <button
              className="tb-icon-btn"
              onClick={() => { setUserMenuOpen(false); setNotificationsOpen((o) => !o); }}
              title="Notifications"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </button>
            <div className="tb-profile-wrap">
              <button
                className="tb-icon-btn tb-profile-btn"
                onClick={() => { setNotificationsOpen(false); setUserMenuOpen((o) => !o); }}
                title="Profile"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
                </svg>
              </button>
            </div>
          </div>

          <NotificationsPanel
            open={notificationsOpen}
            onClose={() => setNotificationsOpen(false)}
            count={0}
          />
          <UserMenu
            open={userMenuOpen}
            onClose={() => setUserMenuOpen(false)}
            user={user}
            onLogout={logout}
            onOrgDetails={() => handleNavigate("config-org-setup")}
            onOrgStructure={() => handleNavigate("config-org-setup")}
          />

          <div className="content">
            {page === "dashboard" && (
              <Dashboard
                employees={employees}
                leaves={leaves}
                jobs={jobs}
                stats={dashboardStats}
                user={user}
                onNavigate={handleNavigate}
                apiMode={apiMode}
              />
            )}
            {page === "employees-preboarding" && <Preboarding />}
            {page === "employees-onboarding" && <EmployeeOnboarding />}
            {(page === "employees" || page === "employees-all") && (
              <Employees
                employees={employees}
                setEmployees={setEmployees}
                apiMode={apiMode}
                ensureDeptId={ensureDeptId}
                refreshFromApi={refreshFromApi}
              />
            )}
            {page === "attendance-view" && <Attendance employees={employees} apiMode={apiMode} />}
            {page === "attendance-approval" && <AttendanceApproval employees={employees} apiMode={apiMode} />}
            {page === "attendance-overtime" && (
              <ShiftsOvertime employees={employees} apiMode={apiMode} initialTab="overtime" />
            )}
            {page === "attendance" && <Attendance employees={employees} apiMode={apiMode} />}
            {(page === "leave" || page === "leave-my") && (
              <Leave
                employees={employees}
                leaves={leaves}
                setLeaves={setLeaves}
                apiMode={apiMode}
                refreshFromApi={refreshFromApi}
              />
            )}
            {page === "leave-approvals" && <LeaveApprovals />}
            {page === "leave-holiday" && <Holiday />}
            {page === "leave-adjustment" && <LeaveAdjustment />}
            {page === "leave-plans" && <LeavePlans />}
            {page === "payroll" && (
              <Payroll employees={employees} apiMode={apiMode} />
            )}
            {page === "payroll-monthly" && <MonthlyPay />}
            {page === "payroll-payslips" && <Payslips />}
            {page === "payroll-salary-components" && <SalaryComponents />}
            {page === "payroll-statutory" && <StatutoryComponents />}
            {page === "payroll-breakup" && <SalaryBreakup />}
            {page === "payroll-on-hold" && <SalaryOnHold />}
            {(page === "payroll-settings") && (
              <Placeholder
                title={
                  "Payroll Settings"
                }
                subtitle="Configuration coming soon"
              />
            )}
            {page === "shifts-manage" && <ManageShifts />}
            {page === "shifts-monthly" && <ManageMonthlyShifts />}
            {page === "shifts-weekly-off" && <SetWeeklyOff />}
            {page === "shifts" && (
              <ShiftsOvertime employees={employees} apiMode={apiMode} initialTab="shifts" />
            )}
            {(page === "expenses" || page === "expenses-overview" || page === "expenses-my" || page === "expenses-approvals") && (
              <Expenses employees={employees} apiMode={apiMode} refreshFromApi={refreshFromApi} view={page} />
            )}
            {page === "sitevisits" && <SiteVisits employees={employees} apiMode={apiMode} />}
            {page === "recruitment" && (
              <Recruitment jobs={jobs} setJobs={setJobs} apiMode={apiMode} refreshFromApi={refreshFromApi} />
            )}
            {page === "settings" && (
              <Settings settingsData={settingsData} setSettingsData={setSettingsData} apiMode={apiMode} />
            )}
            {page === "config-org-setup" && <OrganizationSetup />}
            {page === "config-roles" && <RolesPermissions />}
            {(page === "assets" || page === "assets-company" || page === "assets-allocate" || page === "assets-mapped") && (
              <AssetManagement view={page} />
            )}
            {page === "announcements" && <Announcements />}
            {page === "mis-attendance" && <AttendanceReport />}
            {page === "mis-leave" && <LeaveReport />}
            {page === "mis-expense" && <ExpenseReport />}
            {page === "mis-sitevisit" && <SiteVisitReport />}
            {page === "mis-employee" && <EmployeeReport />}
            {(page === "mis") && (
              <MISReports apiMode={apiMode} />
            )}
          </div>
        </main>
      </div>
    </>
  );
}

export default function AppPreview() {
  return (
    <AuthProvider>
      <AppPreviewContent />
    </AuthProvider>
  );
}
