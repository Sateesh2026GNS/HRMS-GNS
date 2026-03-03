import { useState, useEffect } from "react";
import "./Sidebar.css";

const NAV_BLUE = "#1f57d6";
const NAV_ACTIVE = "#2e71f7";

const Icons = {
  dashboard: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  ),
  attendance: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <line x1="10" y1="9" x2="8" y2="9" />
    </svg>
  ),
  leave: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
  shift: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 12h16M4 12l4-4M4 12l4 4M20 12l-4-4M20 12l-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  employee: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
      <circle cx="18" cy="14" r="2" />
    </svg>
  ),
  expense: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  ),
  sitevisit: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  asset: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
    </svg>
  ),
  payroll: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M12 12h4" />
      <path d="M12 16h4" />
      <path d="M8 12h.01" />
    </svg>
  ),
  mis: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M9 15l2 2 4-4" />
    </svg>
  ),
  announcements: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="22" />
      <line x1="8" y1="22" x2="16" y2="22" />
    </svg>
  ),
  config: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <line x1="9" y1="9" x2="15" y2="9" />
      <line x1="9" y1="15" x2="15" y2="15" />
    </svg>
  ),
};

const ChevronDown = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

const MENU_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "dashboard", expandable: false },
  {
    id: "attendance",
    label: "Attendance",
    icon: "attendance",
    expandable: true,
    subItems: [
      { id: "attendance-view", label: "View" },
      { id: "attendance-approval", label: "Approval" },
      { id: "attendance-overtime", label: "Overtime" },
    ],
  },
  {
    id: "leave",
    label: "Leave Tracker",
    icon: "leave",
    expandable: true,
    subItems: [
      { id: "leave-my", label: "My Leaves" },
      { id: "leave-approvals", label: "Leave Approvals" },
      { id: "leave-holiday", label: "Holiday" },
      { id: "leave-adjustment", label: "Leave Adjustment" },
      { id: "leave-plans", label: "Leave Plans" },
    ],
  },
  {
    id: "shifts",
    label: "Shift Management",
    icon: "shift",
    expandable: true,
    subItems: [
      { id: "shifts-manage", label: "Manage Shifts" },
      { id: "shifts-monthly", label: "Manage Monthly Shift" },
      { id: "shifts-weekly-off", label: "Set Weekly Off" },
    ],
  },
  {
    id: "employees",
    label: "Employee Management",
    icon: "employee",
    expandable: true,
    subItems: [
      { id: "employees-preboarding", label: "Preboarding" },
      { id: "employees-onboarding", label: "Employee Onboarding" },
      { id: "employees-all", label: "All Employees" },
    ],
  },
  {
    id: "expenses",
    label: "Expense Management",
    icon: "expense",
    expandable: true,
    subItems: [
      { id: "expenses-overview", label: "Overview" },
      { id: "expenses-my", label: "My Expenses" },
      { id: "expenses-approvals", label: "Expense Approvals" },
    ],
  },
  { id: "sitevisits", label: "Site Visit", icon: "sitevisit", expandable: false },
  {
    id: "assets",
    label: "Asset Management",
    icon: "asset",
    expandable: true,
    subItems: [
      { id: "assets-company", label: "Company Assets" },
      { id: "assets-allocate", label: "Allocate Assets" },
      { id: "assets-mapped", label: "Mapped Assets" },
    ],
  },
  {
    id: "payroll",
    label: "Payroll",
    icon: "payroll",
    expandable: true,
    subItems: [
      { id: "payroll-salary-components", label: "Salary Components" },
      { id: "payroll-statutory", label: "Statutory Components" },
      { id: "payroll-breakup", label: "Salary Breakup" },
      { id: "payroll-monthly", label: "Monthly Pay" },
      { id: "payroll-on-hold", label: "Salary On Hold" },
      { id: "payroll-payslips", label: "My payslips" },
      { id: "payroll-settings", label: "Settings" },
    ],
  },
  {
    id: "mis",
    label: "MIS Reports",
    icon: "mis",
    expandable: true,
    subItems: [
      { id: "mis-attendance", label: "Attendance" },
      { id: "mis-leave", label: "Leave" },
      { id: "mis-expense", label: "Expense" },
      { id: "mis-sitevisit", label: "Site Visit" },
      { id: "mis-employee", label: "Employee" },
    ],
  },
  { id: "announcements", label: "Announcements", icon: "announcements", expandable: false },
  {
    id: "configuration",
    label: "Configuration",
    icon: "config",
    expandable: true,
    subItems: [
      { id: "config-org-setup", label: "Organization Setup" },
      { id: "config-roles", label: "Roles and Permissions" },
    ],
  },
];

export default function Sidebar({ activePage, onNavigate, pendingLeaveCount, collapsed }) {
  const getActiveIds = (item) => {
    if (item.subItems) return item.subItems.map((s) => s.id);
    return item.subPages || [];
  };

  const getInitialExpanded = () => {
    const init = {};
    MENU_ITEMS.forEach((item) => {
      const ids = getActiveIds(item);
      if (item.expandable && ids.includes(activePage)) init[item.id] = true;
    });
    return init;
  };
  const [expanded, setExpanded] = useState(getInitialExpanded);

  useEffect(() => {
    setExpanded((prev) => {
      const next = { ...prev };
      MENU_ITEMS.forEach((item) => {
        const ids = getActiveIds(item);
        if (item.expandable && ids.includes(activePage)) next[item.id] = true;
      });
      return next;
    });
  }, [activePage]);

  const toggleExpand = (id) => {
    if (!MENU_ITEMS.find((m) => m.id === id)?.expandable) return;
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleNav = (item) => {
    const subIds = item.subItems ? item.subItems.map((s) => s.id) : item.subPages;
    if (item.expandable && subIds?.length) {
      const willExpand = !expanded[item.id];
      setExpanded((prev) => ({ ...prev, [item.id]: willExpand }));
      if (willExpand) onNavigate(subIds[0]);
    } else {
      onNavigate(item.id);
    }
  };

  const isActive = (item) => {
    if (item.id === activePage) return true;
    const ids = getActiveIds(item);
    return ids.includes(activePage);
  };

  return (
    <aside className={`sidebar-otu ${collapsed ? "sidebar-collapsed" : ""}`}>
      <div className="sidebar-logo">
        <div className="logo-graphic">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="14" stroke="#1f57d6" strokeWidth="2" fill="rgba(31,87,214,0.08)" />
            <circle cx="20" cy="20" r="5" fill="#1f57d6" />
            <path d="M20 6v4M20 30v4M6 20h4M30 20h4" stroke="#1f57d6" strokeWidth="2" />
            <rect x="9" y="11" width="5" height="2" rx="0.5" fill="#1f57d6" opacity="0.8" />
            <rect x="9" y="27" width="5" height="2" rx="0.5" fill="#1f57d6" opacity="0.8" />
            <rect x="26" y="11" width="5" height="2" rx="0.5" fill="#f5a623" opacity="0.9" />
            <rect x="26" y="27" width="5" height="2" rx="0.5" fill="#f5a623" opacity="0.9" />
          </svg>
        </div>
        <div className="logo-text">
          <span className="logo-hr">HR</span>
          <span className="logo-plus">PLUS</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {MENU_ITEMS.map((item) => {
          const active = isActive(item);
          const isExpanded = expanded[item.id];
          return (
            <div key={item.id} className={`nav-item-wrapper ${isExpanded ? "expanded" : ""}`}>
              <div
                className={`nav-item ${active ? "active" : ""}`}
                onClick={() => handleNav(item)}
                style={{
                  backgroundColor: active ? NAV_ACTIVE : "transparent",
                }}
              >
                <span className="nav-icon">{Icons[item.icon]}</span>
                <span className="nav-label">{item.label}</span>
                {item.id === "leave" && pendingLeaveCount > 0 && (
                  <span className="nav-badge">{pendingLeaveCount}</span>
                )}
                {item.expandable && (
                  <span
                    className={`nav-chevron ${isExpanded ? "rotated" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleExpand(item.id);
                    }}
                  >
                    <ChevronDown />
                  </span>
                )}
              </div>
              {item.expandable && isExpanded && (item.subItems || item.subPages) && (
                <div className="nav-sub nav-sub-bullets">
                  {item.subItems
                    ? item.subItems.map((sub) => (
                        <div
                          key={sub.id}
                          className={`nav-sub-item ${activePage === sub.id ? "active" : ""}`}
                          onClick={() => onNavigate(sub.id)}
                        >
                          <span className="nav-sub-bullet" />
                          {sub.label}
                        </div>
                      ))
                    : item.subPages.map((subId) => (
                        <div
                          key={subId}
                          className={`nav-sub-item ${activePage === subId ? "active" : ""}`}
                          onClick={() => onNavigate(subId)}
                        >
                          <span className="nav-sub-bullet" />
                          {item.subLabels?.[subId] ||
                            (subId === "employees" && "Employees") ||
                            (subId === "recruitment" && "Recruitment") ||
                            (subId === "leave" && "Leave") ||
                            (subId === "shifts" && "Shifts & Overtime") ||
                            (subId === "expenses" && "Expenses") ||
                            (subId === "assets" && "Assets") ||
                            (subId === "payroll" && "Payroll") ||
                            (subId === "mis" && "Reports") ||
                            (subId === "settings" && "Settings") ||
                            subId}
                        </div>
                      ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
