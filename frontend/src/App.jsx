export { default } from "./AppPreview";
export { default } from "./AppPreview";
import { useState } from "react";
import GlobalStyles from "./components/GlobalStyles";
import { INITIAL_EMPLOYEES, INITIAL_LEAVES, INITIAL_JOBS } from "./data/mockData";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Attendance from "./pages/Attendance";
import Leave from "./pages/Leave";
import Payroll from "./pages/Payroll";
import Recruitment from "./pages/Recruitment";
import Settings from "./pages/Settings";

const PAGES = [
  { id: "dashboard", label: "Dashboard", icon: "▦" },
  { id: "employees", label: "Employees", icon: "◎" },
  { id: "attendance", label: "Attendance", icon: "◈" },
  { id: "leave", label: "Leave", icon: "◇" },
  { id: "payroll", label: "Payroll", icon: "◆" },
  { id: "recruitment", label: "Recruitment", icon: "◉" },
  { id: "settings", label: "Settings", icon: "◌" },
];

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);
  const [leaves, setLeaves] = useState(INITIAL_LEAVES);
  const [jobs, setJobs] = useState(INITIAL_JOBS);

  const cur = PAGES.find((p) => p.id === page);
  const pending = leaves.filter((l) => l.status === "Pending").length;

  return (
    <>
      <GlobalStyles />
      <div className="hrms">
        <aside className="sb">
          <div className="sb-logo">
            CORP<span>IO</span>
            <div className="sb-tag">Human Resources Platform</div>
          </div>
          <div style={{ flex: 1, paddingTop: 6, overflowY: "auto" }}>
            <div className="sb-sec">Navigation</div>
            {PAGES.map((p) => (
              <div
                key={p.id}
                className={`nav ${page === p.id ? "on" : ""}`}
                onClick={() => setPage(p.id)}
              >
                <span style={{ width: 14, textAlign: "center", fontSize: 13 }}>
                  {p.icon}
                </span>
                {p.label}
                {p.id === "leave" && pending > 0 && (
                  <span
                    className="badge by"
                    style={{ marginLeft: "auto", padding: "1px 5px" }}
                  >
                    {pending}
                  </span>
                )}
              </div>
            ))}
          </div>
          <div className="sb-bot">
            <div
              style={{
                marginBottom: 10,
                padding: "6px 8px",
                borderRadius: 6,
                background: "rgba(0,212,255,0.07)",
                border: "1px solid rgba(0,212,255,0.15)",
                fontSize: 9,
                color: "var(--accent)",
                textAlign: "center",
              }}
            >
              🖥️ Preview Mode — No Backend Required
            </div>
            <div className="uchip">
              <div className="uav">SR</div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    fontFamily: "Syne",
                  }}
                >
                  Sofia Russo
                </div>
                <div style={{ fontSize: 9, color: "var(--muted)" }}>
                  HR Administrator
                </div>
              </div>
              <div
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "var(--green)",
                }}
              />
            </div>
          </div>
        </aside>

        <main className="main">
          <div className="topbar">
            <div className="tb-title">{cur?.label}</div>
            <div
              style={{
                fontSize: 9,
                color: "var(--muted)",
                marginRight: "auto",
                marginLeft: 10,
              }}
            >
              CORPIQ HRMS ·{" "}
              {new Date().toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 5,
                padding: "4px 9px",
                borderRadius: 5,
                background: "rgba(52,211,153,0.1)",
                color: "var(--green)",
                fontSize: 9,
                fontFamily: "Syne",
                fontWeight: 600,
              }}
            >
              <div
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  background: "var(--green)",
                }}
              />
              Live Preview
            </div>
          </div>

          <div className="content">
            {page === "dashboard" && (
              <Dashboard employees={employees} leaves={leaves} jobs={jobs} />
            )}
            {page === "employees" && (
              <Employees employees={employees} setEmployees={setEmployees} />
            )}
            {page === "attendance" && <Attendance employees={employees} />}
            {page === "leave" && (
              <Leave
                employees={employees}
                leaves={leaves}
                setLeaves={setLeaves}
              />
            )}
            {page === "payroll" && <Payroll employees={employees} />}
            {page === "recruitment" && (
              <Recruitment jobs={jobs} setJobs={setJobs} />
            )}
            {page === "settings" && <Settings />}
          </div>
        </main>
      </div>
    </>
  );
}
import { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Departments from "./pages/Departments";
import Employees from "./pages/Employees";
import Attendance from "./pages/Attendance";
import Leave from "./pages/Leave";
import Payroll from "./pages/Payroll";

function AuthForms() {
  const [showLogin, setShowLogin] = useState(true);
  return showLogin ? (
    <Login onSwitchToRegister={() => setShowLogin(false)} />
  ) : (
    <Register onSwitchToLogin={() => setShowLogin(true)} />
  );
}

const PAGE_COMPONENTS = {
  dashboard: Dashboard,
  departments: Departments,
  employees: Employees,
  attendance: Attendance,
  leave: Leave,
  payroll: Payroll,
};

function AppContent() {
  const { user, loading } = useAuth();
  const [page, setPage] = useState("dashboard");
  const PageComponent = PAGE_COMPONENTS[page];

  if (loading) {
    return <div style={{ padding: "2rem" }}>Loading...</div>;
  }

  if (!user) {
    return <AuthForms />;
  }

  return (
    <Layout activePage={page} onNavigate={setPage}>
      <PageComponent />
    </Layout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
import { useEffect, useState } from "react";
import { api } from "./api";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Departments from "./pages/Departments";
import Employees from "./pages/Employees";
import Attendance from "./pages/Attendance";
import Leave from "./pages/Leave";
import Payroll from "./pages/Payroll";

function AuthForms() {
  const [showLogin, setShowLogin] = useState(true);
  return showLogin ? (
    <Login onSwitchToRegister={() => setShowLogin(false)} />
  ) : (
    <Register onSwitchToLogin={() => setShowLogin(true)} />
  );
}

const PAGE_COMPONENTS = {
  dashboard: Dashboard,
  departments: Departments,
  employees: Employees,
  attendance: Attendance,
  leave: Leave,
  payroll: Payroll,
};

function AppContent() {
  const { user, loading } = useAuth();
  const [page, setPage] = useState("dashboard");
  const PageComponent = PAGE_COMPONENTS[page];

  if (loading) {
    return <div style={{ padding: "2rem" }}>Loading...</div>;
  }

  if (!user) {
    return <AuthForms />;
  }

  return (
    <Layout activePage={page} onNavigate={setPage}>
      <PageComponent />
    </Layout>
  );
}

function LegacyApp() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
import { AuthProvider, useAuth } from "./context/AuthContext";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Departments from "./pages/Departments";
import Employees from "./pages/Employees";
import Attendance from "./pages/Attendance";
import Leave from "./pages/Leave";
import Payroll from "./pages/Payroll";

function AuthForms() {
  const [showLogin, setShowLogin] = useState(true);
  return showLogin ? (
    <Login onSwitchToRegister={() => setShowLogin(false)} />
  ) : (
    <Register onSwitchToLogin={() => setShowLogin(true)} />
  );
}

const PAGE_COMPONENTS = {
  dashboard: Dashboard,
  departments: Departments,
  employees: Employees,
  attendance: Attendance,
  leave: Leave,
  payroll: Payroll,
};

function AppContent() {
  const { user, loading } = useAuth();
  const [page, setPage] = useState("dashboard");
  const PageComponent = PAGE_COMPONENTS[page];

  if (loading) {
    return <div style={{ padding: "2rem" }}>Loading...</div>;
  }

  if (!user) {
    return <AuthForms />;
  }

  return (
    <Layout activePage={page} onNavigate={setPage}>
      <PageComponent />
    </Layout>
  );
}

function LegacyApp() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

const INITIAL_EMPLOYEES = [
  { id: 1, name: "Aria Chen", role: "Senior Engineer", dept: "Engineering", salary: 120000, status: "Active", email: "aria@corp.io", phone: "+1 555-0101", joined: "2021-03-15" },
  { id: 2, name: "Marcus Webb", role: "Product Manager", dept: "Product", salary: 110000, status: "Active", email: "marcus@corp.io", phone: "+1 555-0102", joined: "2020-07-22" },
  { id: 3, name: "Priya Sharma", role: "UX Designer", dept: "Design", salary: 95000, status: "Active", email: "priya@corp.io", phone: "+1 555-0103", joined: "2022-01-10" },
  { id: 4, name: "Jordan Lee", role: "Data Analyst", dept: "Analytics", salary: 88000, status: "On Leave", email: "jordan@corp.io", phone: "+1 555-0104", joined: "2021-11-05" },
  { id: 5, name: "Sofia Russo", role: "HR Specialist", dept: "HR", salary: 78000, status: "Active", email: "sofia@corp.io", phone: "+1 555-0105", joined: "2019-06-01" },
  { id: 6, name: "Devon Park", role: "Backend Engineer", dept: "Engineering", salary: 115000, status: "Active", email: "devon@corp.io", phone: "+1 555-0106", joined: "2022-08-18" },
  { id: 7, name: "Natalie Fox", role: "Marketing Lead", dept: "Marketing", salary: 92000, status: "Active", email: "natalie@corp.io", phone: "+1 555-0107", joined: "2020-02-14" },
  { id: 8, name: "Eli Torres", role: "DevOps Engineer", dept: "Engineering", salary: 108000, status: "Inactive", email: "eli@corp.io", phone: "+1 555-0108", joined: "2018-09-30" },
];

const INITIAL_LEAVES = [
  { id: 1, employeeId: 4, employee: "Jordan Lee", type: "Annual Leave", from: "2025-02-10", to: "2025-02-14", days: 5, status: "Approved", reason: "Family vacation" },
  { id: 2, employeeId: 1, employee: "Aria Chen", type: "Sick Leave", from: "2025-02-18", to: "2025-02-19", days: 2, status: "Pending", reason: "Medical appointment" },
  { id: 3, employeeId: 6, employee: "Devon Park", type: "Casual Leave", from: "2025-02-25", to: "2025-02-25", days: 1, status: "Pending", reason: "Personal work" },
  { id: 4, employeeId: 3, employee: "Priya Sharma", type: "Annual Leave", from: "2025-03-03", to: "2025-03-07", days: 5, status: "Rejected", reason: "Spring break" },
  { id: 5, employeeId: 2, employee: "Marcus Webb", type: "Work From Home", from: "2025-02-20", to: "2025-02-21", days: 2, status: "Approved", reason: "Home renovation" },
];

const INITIAL_JOBS = [
  { id: 1, title: "Full Stack Developer", dept: "Engineering", location: "Remote", applicants: 42, status: "Open", posted: "2025-01-15" },
  { id: 2, title: "Product Designer", dept: "Design", location: "Hybrid", applicants: 28, status: "Open", posted: "2025-01-22" },
  { id: 3, title: "Growth Marketing Manager", dept: "Marketing", location: "On-site", applicants: 15, status: "Closed", posted: "2024-12-10" },
  { id: 4, title: "Senior Data Scientist", dept: "Analytics", location: "Remote", applicants: 33, status: "Open", posted: "2025-02-01" },
];

const DEPT_COLORS = {
  Engineering: "#00d4ff", Product: "#a78bfa", Design: "#f472b6",
  Analytics: "#34d399", HR: "#fb923c", Marketing: "#facc15",
};

const initials = (name) => name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);
const fmtDate = (d) => d ? new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—";
const fmtSalary = (n) => `$${(n / 1000).toFixed(0)}K`;
const fmtMoney = (n) => `$${Number(n).toLocaleString()}`;

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const S = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    :root{
      --bg:#0a0a0c;--bg2:#111116;--bg3:#18181f;--border:#252530;
      --text:#e8e8f0;--muted:#6b6b80;
      --accent:#00d4ff;--accent2:#a78bfa;
      --green:#34d399;--red:#f87171;--yellow:#facc15;--orange:#fb923c;
    }
    .hrms{display:flex;height:100vh;overflow:hidden;background:var(--bg);font-family:'JetBrains Mono',monospace;color:var(--text)}
    /* SIDEBAR */
    .sb{width:220px;min-width:220px;background:var(--bg2);border-right:1px solid var(--border);display:flex;flex-direction:column}
    .sb-logo{padding:22px 20px 16px;border-bottom:1px solid var(--border);font-family:'Syne',sans-serif;font-size:20px;font-weight:800}
    .sb-logo span{color:var(--accent)}
    .sb-tag{font-size:8px;color:var(--muted);letter-spacing:2px;text-transform:uppercase;margin-top:2px}
    .sb-sec{padding:14px 10px 4px;font-size:8px;color:var(--muted);letter-spacing:2px;text-transform:uppercase}
    .nav{display:flex;align-items:center;gap:9px;padding:9px 10px;margin:2px 6px;border-radius:8px;cursor:pointer;transition:all 0.15s;font-size:11px;color:var(--muted);font-family:'Syne',sans-serif;font-weight:600;border:1px solid transparent}
    .nav:hover{background:var(--bg3);color:var(--text)}
    .nav.on{background:rgba(0,212,255,0.1);color:var(--accent);border-color:rgba(0,212,255,0.2)}
    .sb-bot{margin-top:auto;padding:14px;border-top:1px solid var(--border)}
    .uchip{display:flex;align-items:center;gap:9px;padding:7px;border-radius:8px}
    .uav{width:30px;height:30px;border-radius:7px;background:linear-gradient(135deg,var(--accent),var(--accent2));display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:#000;font-family:'Syne',sans-serif;flex-shrink:0}
    /* MAIN */
    .main{flex:1;display:flex;flex-direction:column;overflow:hidden}
    .topbar{height:56px;background:var(--bg2);border-bottom:1px solid var(--border);display:flex;align-items:center;padding:0 20px;gap:14px}
    .tb-title{font-family:'Syne',sans-serif;font-size:16px;font-weight:700;flex:1}
    .sb-box{display:flex;align-items:center;gap:7px;background:var(--bg3);border:1px solid var(--border);border-radius:8px;padding:6px 11px;width:200px}
    .sb-box input{background:transparent;border:none;outline:none;color:var(--text);font-family:'JetBrains Mono',monospace;font-size:11px;width:100%}
    .sb-box input::placeholder{color:var(--muted)}
    .content{flex:1;overflow-y:auto;padding:20px}
    .content::-webkit-scrollbar{width:3px}
    .content::-webkit-scrollbar-thumb{background:var(--border);border-radius:2px}
    /* CARDS */
    .card{background:var(--bg2);border:1px solid var(--border);border-radius:12px;padding:18px}
    .card-sm{padding:13px}
    .ct{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;margin-bottom:2px}
    .cs{font-size:9px;color:var(--muted);letter-spacing:1px;text-transform:uppercase;margin-bottom:14px}
    /* GRIDS */
    .g2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
    .g3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px}
    .g4{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
    /* STAT */
    .sc{background:var(--bg2);border:1px solid var(--border);border-radius:12px;padding:18px;position:relative;overflow:hidden}
    .sc::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:var(--ac,var(--accent))}
    .sl{font-size:9px;color:var(--muted);letter-spacing:1.5px;text-transform:uppercase}
    .sv{font-family:'Syne',sans-serif;font-size:30px;font-weight:800;line-height:1;margin:7px 0 3px}
    .si{position:absolute;right:14px;top:14px;font-size:26px;opacity:0.12}
    /* BTN */
    .btn{padding:7px 14px;border-radius:8px;cursor:pointer;font-family:'Syne',sans-serif;font-size:11px;font-weight:600;border:none;transition:all 0.15s;display:inline-flex;align-items:center;gap:5px}
    .bp{background:var(--accent);color:#000}.bp:hover{filter:brightness(1.12)}
    .bo{background:transparent;color:var(--text);border:1px solid var(--border)}.bo:hover{border-color:var(--accent);color:var(--accent)}
    .bd{background:rgba(248,113,113,0.15);color:var(--red);border:1px solid rgba(248,113,113,0.2)}.bd:hover{background:rgba(248,113,113,0.25)}
    .bg2c{background:rgba(52,211,153,0.15);color:var(--green);border:1px solid rgba(52,211,153,0.2)}.bg2c:hover{background:rgba(52,211,153,0.25)}
    .bsm{padding:4px 9px;font-size:10px;border-radius:6px}
    /* TABLE */
    .tw{overflow-x:auto}
    table{width:100%;border-collapse:collapse;font-size:11px}
    th{text-align:left;padding:9px 11px;color:var(--muted);font-size:9px;letter-spacing:1.5px;text-transform:uppercase;border-bottom:1px solid var(--border);font-weight:500}
    td{padding:11px;border-bottom:1px solid rgba(37,37,48,0.5);vertical-align:middle}
    tr:last-child td{border-bottom:none}
    tr:hover td{background:rgba(255,255,255,0.02)}
    .av{width:30px;height:30px;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;font-family:'Syne',sans-serif;flex-shrink:0}
    /* BADGE */
    .badge{display:inline-flex;align-items:center;padding:2px 7px;border-radius:4px;font-size:9px;font-weight:600;letter-spacing:0.5px;font-family:'Syne',sans-serif}
    .bg{background:rgba(52,211,153,0.15);color:var(--green)}
    .br{background:rgba(248,113,113,0.15);color:var(--red)}
    .by{background:rgba(250,204,21,0.15);color:var(--yellow)}
    .bb{background:rgba(0,212,255,0.15);color:var(--accent)}
    .bp2{background:rgba(167,139,250,0.15);color:var(--accent2)}
    .bgr{background:rgba(107,107,128,0.2);color:var(--muted)}
    /* FORM */
    .fg{margin-bottom:13px}
    .fl{font-size:9px;color:var(--muted);letter-spacing:1px;text-transform:uppercase;margin-bottom:5px;display:block}
    .fi{width:100%;background:var(--bg3);border:1px solid var(--border);border-radius:8px;padding:8px 11px;color:var(--text);font-family:'JetBrains Mono',monospace;font-size:11px;outline:none;transition:border-color 0.15s}
    .fi:focus{border-color:var(--accent)}
    select.fi{appearance:none;cursor:pointer}
    textarea.fi{resize:vertical;min-height:72px}
    /* MODAL */
    .mo{position:fixed;inset:0;background:rgba(0,0,0,0.82);backdrop-filter:blur(4px);z-index:100;display:flex;align-items:center;justify-content:center}
    .md{background:var(--bg2);border:1px solid var(--border);border-radius:14px;padding:24px;width:480px;max-height:85vh;overflow-y:auto}
    .md::-webkit-scrollbar{width:3px}
    .md::-webkit-scrollbar-thumb{background:var(--border);border-radius:2px}
    .mt2{font-family:'Syne',sans-serif;font-size:17px;font-weight:800;margin-bottom:3px}
    .ms{font-size:10px;color:var(--muted);margin-bottom:20px}
    .ma{display:flex;gap:9px;justify-content:flex-end;margin-top:20px}
    /* TABS */
    .tabs{display:flex;gap:3px;margin-bottom:16px;background:var(--bg3);border-radius:9px;padding:3px;width:fit-content}
    .tab{padding:6px 14px;border-radius:7px;cursor:pointer;font-size:11px;font-family:'Syne',sans-serif;font-weight:600;transition:all 0.15s;color:var(--muted)}
    .tab.on{background:var(--bg2);color:var(--text);box-shadow:0 2px 8px rgba(0,0,0,0.3)}
    /* PROGRESS */
    .pb{height:3px;background:var(--bg3);border-radius:2px;overflow:hidden;margin-top:5px}
    .pf{height:100%;border-radius:2px;transition:width 0.5s ease}
    /* NOTICE */
    .notice{background:rgba(0,212,255,0.08);border:1px solid rgba(0,212,255,0.2);border-radius:8px;padding:10px 14px;font-size:10px;color:var(--accent);margin-bottom:14px}
    /* ATT */
    .ag{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}
    .ac{aspect-ratio:1;border-radius:3px;display:flex;align-items:center;justify-content:center;font-size:8px;cursor:pointer;transition:transform 0.1s}
    .ac:hover{transform:scale(1.1)}
    .aP{background:rgba(52,211,153,0.25);color:var(--green)}
    .aA{background:rgba(248,113,113,0.2);color:var(--red)}
    .aL{background:rgba(250,204,21,0.2);color:var(--yellow)}
    .aH{background:rgba(250,204,21,0.15);color:var(--yellow)}
    .aW{background:var(--bg3);color:var(--border)}
    .aF{background:rgba(255,255,255,0.03);color:var(--border)}
    /* CHART */
    .cbars{display:flex;align-items:flex-end;gap:7px;height:90px}
    .bar{flex:1;border-radius:4px 4px 0 0;transition:opacity 0.2s;cursor:pointer}
    .bar:hover{opacity:0.75}
    /* DOT */
    .dot{width:5px;height:5px;border-radius:50%;background:var(--yellow);display:inline-block;margin-left:5px}
    /* ANIM */
    @keyframes fi2{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
    .fa{animation:fi2 0.22s ease}
    /* UTILS */
    .mb14{margin-bottom:14px}.mb18{margin-bottom:18px}.mt14{margin-top:14px}.mt18{margin-top:18px}
    .flex{display:flex}.items-c{align-items:center}.jb{justify-content:space-between}.f1{flex:1}
    .gap8{gap:8px}.gap10{gap:10px}.gap12{gap:12px}
  `}</style>
);

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const Av = ({ name, dept, size = 30 }) => {
  const c = DEPT_COLORS[dept] || "#00d4ff";
  return (
    <div className="av" style={{ width: size, height: size, background: `${c}22`, color: c }}>
      {initials(name || "??")}
    </div>
  );
};

const Badge = ({ status }) => {
  const m = { Active:"bg", Inactive:"br", "On Leave":"by", Approved:"bg", Pending:"by", Rejected:"br", Open:"bb", Closed:"bgr", Processed:"bb", Paid:"bg" };
  return <span className={`badge ${m[status]||"bgr"}`}>{status}</span>;
};

const Modal = ({ title, sub, onClose, children, actions }) => (
  <div className="mo" onClick={onClose}>
    <div className="md fa" onClick={e => e.stopPropagation()}>
      <div className="mt2">{title}</div>
      {sub && <div className="ms">{sub}</div>}
      {children}
      {actions && <div className="ma">{actions}</div>}
    </div>
  </div>
);

const Field = ({ label, children }) => (
  <div className="fg"><label className="fl">{label}</label>{children}</div>
);

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function Dashboard({ employees, leaves, jobs, stats }) {
  const active = employees.filter(e => e.status === "Active").length;
  const onLeave = employees.filter(e => e.status === "On Leave").length;
  const depts = stats?.departments ?? [...new Set(employees.map(e => e.dept))].length;
  const totalPay = stats?.payroll_total ?? (employees.reduce((a, b) => a + b.salary, 0) / 12);
  const pending = stats?.pending_leave ?? leaves.filter(l => l.status === "Pending").length;
  const openJobs = jobs.filter(j => j.status === "Open").length;

  const deptData = Object.entries(employees.reduce((acc, e) => { acc[e.dept] = (acc[e.dept]||0)+1; return acc; }, {}));
  const maxD = Math.max(...deptData.map(d => d[1]), 1);

  const activity = [
    { t:"✅", txt:"Jordan Lee's leave approved", time:"2m ago" },
    { t:"📋", txt:"New applicant for Full Stack Dev", time:"18m ago" },
    { t:"💰", txt:"Payroll processed for Feb 2025", time:"1h ago" },
    { t:"🎉", txt:"Priya Sharma completed onboarding", time:"3h ago" },
    { t:"📝", txt:"Devon Park requested WFH leave", time:"5h ago" },
  ];

  return (
    <div className="fa">
      <div className="g4 mb18">
        {[
          { l:"Total Employees", v:stats?.total_employees ?? employees.length, c:"var(--accent)", i:"👥", s:`${active} active` },
          { l:"On Leave", v:onLeave, c:"var(--yellow)", i:"🏖️", s:`${pending} requests pending` },
          { l:"Departments", v:depts, c:"var(--accent2)", i:"🏢", s:"Across the org" },
          { l:"Monthly Payroll", v:`$${(Number(totalPay)/1000).toFixed(1)}K`, c:"var(--orange)", i:"💳", s:"Current month" },
        ].map((s,i) => (
          <div key={i} className="sc" style={{"--ac":s.c}}>
            <div className="si">{s.i}</div>
            <div className="sl">{s.l}</div>
            <div className="sv" style={{color:s.c}}>{s.v}</div>
            <div style={{fontSize:10,color:"var(--muted)"}}>{s.s}</div>
          </div>
        ))}
      </div>

      <div className="g2 mb18">
        <div className="card">
          <div className="ct">Headcount by Department</div>
          <div className="cs">Employee distribution</div>
          <div className="cbars">
            {deptData.map(([dept,count]) => (
              <div key={dept} className="bar" title={`${dept}: ${count}`}
                style={{height:`${(count/maxD)*85}%`,background:DEPT_COLORS[dept]||"var(--accent)",opacity:0.85}} />
            ))}
          </div>
          <div style={{display:"flex",gap:7,marginTop:6}}>
            {deptData.map(([dept]) => <div key={dept} style={{flex:1,textAlign:"center",fontSize:8,color:"var(--muted)"}}>{dept.slice(0,3).toUpperCase()}</div>)}
          </div>
        </div>
        <div className="card">
          <div className="ct">Recent Activity</div>
          <div className="cs">Last 24 hours</div>
          {activity.map((a,i) => (
            <div key={i} style={{display:"flex",gap:9,padding:"7px 0",borderBottom:i<activity.length-1?"1px solid rgba(37,37,48,0.5)":"none"}}>
              <span style={{fontSize:13}}>{a.t}</span>
              <div style={{flex:1}}>
                <div style={{fontSize:11}}>{a.txt}</div>
                <div style={{fontSize:9,color:"var(--muted)",marginTop:2}}>{a.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="g3">
        <div className="card">
          <div className="ct">Leave Overview</div>
          <div className="cs">This month</div>
          {[["Annual Leave",12,"var(--accent)"],["Sick Leave",5,"var(--red)"],["Casual Leave",8,"var(--yellow)"]].map(([t,n,c]) => (
            <div key={t} style={{marginBottom:12}}>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:10,marginBottom:4}}>
                <span>{t}</span><span style={{color:c}}>{n}d</span>
              </div>
              <div className="pb"><div className="pf" style={{width:`${(n/20)*100}%`,background:c}} /></div>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="ct">Attendance Today</div>
          <div className="cs">Live tracking</div>
          {[
            ["Present", stats?.present_today ?? active, "var(--green)"],
            ["On Leave", onLeave, "var(--yellow)"],
            ["Absent", stats?.absent_today ?? 1, "var(--red)"],
          ].map(([l,n,c]) => (
            <div key={l} style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <div style={{width:7,height:7,borderRadius:"50%",background:c}} />
                <span style={{fontSize:11}}>{l}</span>
              </div>
              <span style={{fontFamily:"Syne",fontWeight:800,fontSize:20,color:c}}>{n}</span>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="ct">Open Positions</div>
          <div className="cs">Recruitment pipeline</div>
          {jobs.filter(j=>j.status==="Open").map(j => (
            <div key={j.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
              <div>
                <div style={{fontSize:11,fontFamily:"Syne",fontWeight:600}}>{j.title}</div>
                <div style={{fontSize:9,color:"var(--muted)"}}>{j.dept}</div>
              </div>
              <span className="badge bb">{j.applicants}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── EMPLOYEES ────────────────────────────────────────────────────────────────
const DEPTS = ["Engineering","Product","Design","Analytics","HR","Marketing"];
const STATUSES = ["Active","On Leave","Inactive"];
const emptyEmp = { name:"",email:"",phone:"",role:"",dept:"Engineering",salary:"",status:"Active",joined:new Date().toISOString().split("T")[0] };

function Employees({ employees, setEmployees, apiMode, ensureDeptId, refreshFromApi }) {
  const [search, setSearch] = useState("");
  const [fd, setFd] = useState(""); const [fs, setFs] = useState("");
  const [sel, setSel] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState(emptyEmp);

  const filtered = employees.filter(e =>
    (!fd || e.dept===fd) && (!fs || e.status===fs) &&
    (!search || e.name.toLowerCase().includes(search.toLowerCase()) || e.role.toLowerCase().includes(search.toLowerCase()))
  );

  const handleAdd = async () => {
    if (!form.name || !form.email || !form.role) return;
    if (apiMode) {
      const [firstName, ...rest] = form.name.trim().split(" ");
      const lastName = rest.join(" ") || "-";
      const deptId = await ensureDeptId(form.dept);
      await api.employees.create({
        first_name: firstName,
        last_name: lastName,
        email: form.email,
        phone: form.phone || null,
        department_id: deptId,
        designation: form.role || null,
        salary: Number(form.salary) || 0,
        joining_date: form.joined || null,
        status: form.status === "Active" ? "active" : "inactive",
      });
      await refreshFromApi();
      setShowAdd(false);
      setForm(emptyEmp);
      return;
    }
    setEmployees([...employees, { ...form, id: Date.now(), salary: Number(form.salary) || 0 }]);
    setShowAdd(false);
    setForm(emptyEmp);
  };

  const handleUpdate = async () => {
    if (apiMode) {
      const [firstName, ...rest] = form.name.trim().split(" ");
      const lastName = rest.join(" ") || "-";
      const deptId = await ensureDeptId(form.dept);
      await api.employees.update(sel.id, {
        first_name: firstName,
        last_name: lastName,
        email: form.email,
        phone: form.phone || null,
        department_id: deptId,
        designation: form.role || null,
        salary: Number(form.salary) || 0,
        joining_date: form.joined || null,
        status: form.status === "Active" ? "active" : "inactive",
      });
      await refreshFromApi();
      setSel(null);
      setEditMode(false);
      return;
    }
    setEmployees(employees.map(e => e.id === sel.id ? { ...e, ...form, salary: Number(form.salary) } : e));
    setSel(null);
    setEditMode(false);
  };

  const handleDel = async (id) => {
    if (!window.confirm("Delete this employee?")) return;
    if (apiMode) {
      await api.employees.delete(id);
      await refreshFromApi();
      setSel(null);
      return;
    }
    setEmployees(employees.filter(e => e.id !== id));
    setSel(null);
  };

  const openEdit = (emp) => { setForm({...emp,salary:String(emp.salary)}); setEditMode(true); setSel(emp); };

  const EmpForm = () => (
    <div className="g2">
      {[["Full Name","name","text","Jane Doe"],["Email","email","email","jane@corp.io"],["Role","role","text","Engineer"],["Phone","phone","text","+1 555-0000"]].map(([l,k,t,p]) => (
        <Field key={k} label={l}><input className="fi" type={t} placeholder={p} value={form[k]||""} onChange={e=>setForm({...form,[k]:e.target.value})} /></Field>
      ))}
      <Field label="Department">
        <select className="fi" value={form.dept} onChange={e=>setForm({...form,dept:e.target.value})}>
          {DEPTS.map(d=><option key={d}>{d}</option>)}
        </select>
      </Field>
      <Field label="Annual Salary ($)">
        <input className="fi" type="number" placeholder="85000" value={form.salary} onChange={e=>setForm({...form,salary:e.target.value})} />
      </Field>
      <Field label="Status">
        <select className="fi" value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>
          {STATUSES.map(s=><option key={s}>{s}</option>)}
        </select>
      </Field>
      <Field label="Join Date">
        <input className="fi" type="date" value={form.joined} onChange={e=>setForm({...form,joined:e.target.value})} />
      </Field>
    </div>
  );

  return (
    <div className="fa">
      <div style={{display:"flex",gap:9,marginBottom:14,alignItems:"center",flexWrap:"wrap"}}>
        <input className="fi" style={{width:190}} placeholder="Search name or role…" value={search} onChange={e=>setSearch(e.target.value)} />
        <select className="fi" style={{width:130}} value={fd} onChange={e=>setFd(e.target.value)}><option value="">All Depts</option>{DEPTS.map(d=><option key={d}>{d}</option>)}</select>
        <select className="fi" style={{width:130}} value={fs} onChange={e=>setFs(e.target.value)}><option value="">All Status</option>{STATUSES.map(s=><option key={s}>{s}</option>)}</select>
        <span style={{fontSize:10,color:"var(--muted)",marginLeft:"auto"}}>{filtered.length} records</span>
        <button className="btn bp" onClick={()=>{setForm(emptyEmp);setShowAdd(true)}}>+ Add Employee</button>
      </div>

      <div className="card">
        <div className="tw">
          <table>
            <thead><tr><th>Employee</th><th>Role</th><th>Dept</th><th>Salary</th><th>Status</th><th>Joined</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map(e=>(
                <tr key={e.id}>
                  <td onClick={()=>setSel(e)} style={{cursor:"pointer"}}>
                    <div style={{display:"flex",alignItems:"center",gap:9}}>
                      <Av name={e.name} dept={e.dept} />
                      <div>
                        <div style={{fontFamily:"Syne",fontWeight:700,fontSize:11}}>{e.name}</div>
                        <div style={{fontSize:9,color:"var(--muted)"}}>{e.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{fontSize:10,color:"var(--muted)"}}>{e.role}</td>
                  <td><span style={{color:DEPT_COLORS[e.dept]||"var(--accent)",fontSize:10}}>{e.dept}</span></td>
                  <td style={{fontFamily:"Syne",fontWeight:700,color:"var(--green)",fontSize:12}}>{fmtSalary(e.salary)}</td>
                  <td><Badge status={e.status} /></td>
                  <td style={{fontSize:10,color:"var(--muted)"}}>{fmtDate(e.joined)}</td>
                  <td>
                    <div style={{display:"flex",gap:5}}>
                      <button className="btn bo bsm" onClick={()=>openEdit(e)}>Edit</button>
                      <button className="btn bd bsm" onClick={()=>handleDel(e.id)}>✕</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {sel && !editMode && (
        <Modal title={sel.name} sub={`${sel.role} · ${sel.dept}`} onClose={()=>setSel(null)}
          actions={<><button className="btn bo" onClick={()=>setSel(null)}>Close</button><button className="btn bo" onClick={()=>openEdit(sel)}>Edit</button><button className="btn bd" onClick={()=>handleDel(sel.id)}>Delete</button></>}>
          <div style={{marginBottom:14}}><Badge status={sel.status} /></div>
          <div className="g2">
            {[["Email",sel.email],["Phone",sel.phone||"—"],["Annual Salary",fmtMoney(sel.salary)],["Joined",fmtDate(sel.joined)],["Department",sel.dept],["ID",`#${sel.id}`]].map(([k,v])=>(
              <div key={k}><div style={{fontSize:9,color:"var(--muted)",letterSpacing:1,textTransform:"uppercase",marginBottom:2}}>{k}</div><div style={{fontSize:12}}>{v}</div></div>
            ))}
          </div>
        </Modal>
      )}
      {showAdd && (
        <Modal title="Add Employee" sub="Fill in details to create a new record" onClose={()=>setShowAdd(false)}
          actions={<><button className="btn bo" onClick={()=>setShowAdd(false)}>Cancel</button><button className="btn bp" onClick={handleAdd}>Add Employee</button></>}>
          <EmpForm />
        </Modal>
      )}
      {editMode && (
        <Modal title="Edit Employee" sub="Update employee information" onClose={()=>{setEditMode(false);setSel(null)}}
          actions={<><button className="btn bo" onClick={()=>{setEditMode(false);setSel(null)}}>Cancel</button><button className="btn bp" onClick={handleUpdate}>Save Changes</button></>}>
          <EmpForm />
        </Modal>
      )}
    </div>
  );
}

// ─── ATTENDANCE ───────────────────────────────────────────────────────────────
function Attendance({ employees, apiMode }) {
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [apiAtt, setApiAtt] = useState([]);
  const [attEmp, setAttEmp] = useState(() => employees[0]?.id || "");
  const [att, setAtt] = useState(() => {
    const m = {};
    employees.slice(0,6).forEach(emp => {
      m[emp.id] = {};
      for (let d = 1; d <= 28; d++) {
        const dt = new Date(2025,1,d);
        const isWe = dt.getDay()===0||dt.getDay()===6;
        const ds = `2025-02-${String(d).padStart(2,"0")}`;
        if (isWe) m[emp.id][ds]="W";
        else if (emp.status==="On Leave"&&d>7&&d<15) m[emp.id][ds]="L";
        else m[emp.id][ds]=Math.random()>0.88?"A":"P";
      }
    });
    return m;
  });

  const cycle = (empId, ds) => {
    const cur = att[empId]?.[ds];
    if (!cur||cur==="W"||cur==="F") return;
    const nxt = {P:"A",A:"L",L:"P"};
    setAtt(prev=>({...prev,[empId]:{...prev[empId],[ds]:nxt[cur]||"P"}}));
  };

  const days = Array.from({length:28},(_,i)=>i+1);

  useEffect(() => {
    if (!apiMode) return;
    const ym = `${year}-${String(month).padStart(2, "0")}`;
    if (attEmp) {
      api.attendance.report(attEmp, ym).then(setApiAtt).catch(() => {});
    }
  }, [apiMode, attEmp, month, year]);

  useEffect(() => {
    if (employees.length && !attEmp) setAttEmp(employees[0].id);
  }, [employees]);

  const doCheckIn = async () => {
    if (!attEmp) return;
    await api.attendance.checkin(Number(attEmp));
    const data = await api.attendance.list();
    setApiAtt(data);
  };

  const doCheckOut = async () => {
    if (!attEmp) return;
    await api.attendance.checkout(Number(attEmp));
    const data = await api.attendance.list();
    setApiAtt(data);
  };

  if (apiMode) {
    const daysInMonth = new Date(year, month, 0).getDate();
    const dayList = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    const attMap = apiAtt.reduce((acc, r) => {
      const d = (r.date || "").split("-")[2];
      if (!d) return acc;
      const status = (r.status || "present").toLowerCase();
      const code = status === "present" ? "P" : status === "absent" ? "A" : status === "leave" ? "L" : status === "half-day" ? "H" : "P";
      acc[Number(d)] = code;
      return acc;
    }, {});
    return (
      <div className="fa">
        <div className="notice">API Mode: Check-in/out & attendance records</div>
        <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:12}}>
          <select className="fi" style={{width:220}} value={attEmp} onChange={e=>setAttEmp(e.target.value)}>
            {employees.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
          </select>
          <select className="fi" style={{width:110}} value={month} onChange={e=>setMonth(Number(e.target.value))}>
            {MO.map((m,i)=><option key={i+1} value={i+1}>{m}</option>)}
          </select>
          <select className="fi" style={{width:95}} value={year} onChange={e=>setYear(Number(e.target.value))}>
            {[2024,2025,2026,2027].map(y=><option key={y}>{y}</option>)}
          </select>
          <button className="btn bg2c bsm" onClick={doCheckIn}>Check In</button>
          <button className="btn bo bsm" onClick={doCheckOut}>Check Out</button>
        </div>
        <div className="card card-sm" style={{marginBottom:12}}>
          <div style={{fontSize:10,color:"var(--muted)",marginBottom:6}}>Calendar View</div>
          <div className="ag">
            {dayList.map(d => {
              const code = attMap[d] || "F";
              const icons = { P:"✓", A:"✗", L:"○", H:"◐", W:"—", F:"" };
              return <div key={d} className={`ac a${code}`} title={`${year}-${String(month).padStart(2,"0")}-${String(d).padStart(2,"0")}`}><span>{icons[code]}</span></div>;
            })}
          </div>
        </div>
        <div className="card">
          <div className="tw">
            <table>
              <thead><tr><th>Employee</th><th>Date</th><th>Check In</th><th>Check Out</th><th>Status</th></tr></thead>
              <tbody>
                {apiAtt.map(a => {
                  const emp = employees.find(e => e.id === a.employee_id);
                  return (
                    <tr key={a.id}>
                      <td>{emp?.name || a.employee_id}</td>
                      <td>{a.date}</td>
                      <td>{a.check_in ? new Date(a.check_in).toLocaleTimeString() : "—"}</td>
                      <td>{a.check_out ? new Date(a.check_out).toLocaleTimeString() : "—"}</td>
                      <td><Badge status={(a.status || "present").charAt(0).toUpperCase() + (a.status || "present").slice(1)} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fa">
      <div className="notice">Click any day to cycle: ✓ Present → ✗ Absent → ○ Leave. Grey = Weekend.</div>
      <div style={{display:"flex",flexDirection:"column",gap:10}}>
        {employees.slice(0,6).map(emp=>{
          const empAtt = att[emp.id]||{};
          const p = Object.values(empAtt).filter(v=>v==="P").length;
          return (
            <div key={emp.id} className="card card-sm">
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
                <Av name={emp.name} dept={emp.dept} />
                <div style={{flex:1}}>
                  <div style={{fontFamily:"Syne",fontWeight:700,fontSize:12}}>{emp.name}</div>
                  <div style={{fontSize:9,color:"var(--muted)"}}>{emp.role}</div>
                </div>
                <div style={{display:"flex",gap:10,fontSize:10}}>
                  <span style={{color:"var(--green)"}}>✓ {p}</span>
                  <span style={{color:"var(--red)"}}>✗ {Object.values(empAtt).filter(v=>v==="A").length}</span>
                  <span style={{color:"var(--yellow)"}}>○ {Object.values(empAtt).filter(v=>v==="L").length}</span>
                </div>
              </div>
              <div className="ag">
                {days.map(d=>{
                  const ds=`2025-02-${String(d).padStart(2,"0")}`;
                  const s=empAtt[ds]||"F";
                  const icons={P:"✓",A:"✗",L:"○",W:"—",F:""};
                  return <div key={d} className={`ac a${s}`} title={ds} onClick={()=>cycle(emp.id,ds)}>{icons[s]}</div>;
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── LEAVE ────────────────────────────────────────────────────────────────────
const LTYPES = ["Annual Leave","Sick Leave","Casual Leave","Work From Home","Maternity Leave","Paternity Leave"];

function Leave({ employees, leaves, setLeaves, apiMode, refreshFromApi }) {
  const [tab, setTab] = useState("All");
  const [showApply, setShowApply] = useState(false);
  const [form, setForm] = useState({ employeeId:"", type:"Annual Leave", from:"", to:"", reason:"" });

  const filtered = tab==="All" ? leaves : leaves.filter(l=>l.status===tab);
  const pending = leaves.filter(l=>l.status==="Pending").length;

  const computeDays = (f,t) => !f||!t ? 0 : Math.max(1,Math.ceil((new Date(t)-new Date(f))/86400000)+1);

  const handleApply = async () => {
    if (!form.from || !form.to) return;
    const emp = employees.find(e => String(e.id) === String(form.employeeId)) || employees[0];
    const days = computeDays(form.from, form.to);
    if (apiMode) {
      await api.leave.apply({
        employee_id: emp.id,
        leave_type: form.type,
        start_date: form.from,
        end_date: form.to,
        reason: form.reason || null,
        status: "pending",
      });
      await refreshFromApi();
      setShowApply(false);
      return;
    }
    setLeaves([{ id: Date.now(), employeeId: emp.id, employee: emp.name, type: form.type, from: form.from, to: form.to, days, status: "Pending", reason: form.reason }, ...leaves]);
    setShowApply(false);
  };

  const updateStatus = async (id, status) => {
    if (apiMode) {
      await api.leave.approve(id, status.toLowerCase());
      await refreshFromApi();
      return;
    }
    setLeaves(leaves.map(l => l.id === id ? { ...l, status } : l));
  };
  const del = async (id) => {
    if (apiMode) {
      await api.leave.delete(id);
      await refreshFromApi();
      return;
    }
    setLeaves(leaves.filter(l => l.id !== id));
  };

  return (
    <div className="fa">
      <div className="g4 mb18">
        {[["Total",leaves.length,"var(--accent)"],["Approved",leaves.filter(l=>l.status==="Approved").length,"var(--green)"],["Pending",leaves.filter(l=>l.status==="Pending").length,"var(--yellow)"],["Rejected",leaves.filter(l=>l.status==="Rejected").length,"var(--red)"]].map(([l,v,c])=>(
          <div key={l} className="sc" style={{"--ac":c}}>
            <div className="sl">{l} Requests</div>
            <div className="sv" style={{color:c,fontSize:28}}>{v}</div>
          </div>
        ))}
      </div>

      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
        <div className="tabs" style={{marginBottom:0}}>
          {["All","Pending","Approved","Rejected"].map(t=>(
            <div key={t} className={`tab ${tab===t?"on":""}`} onClick={()=>setTab(t)}>
              {t}{t==="Pending"&&pending>0&&<span className="dot"/>}
            </div>
          ))}
        </div>
        <button className="btn bp" onClick={()=>{setForm({employeeId:String(employees[0]?.id||""),type:"Annual Leave",from:"",to:"",reason:""});setShowApply(true)}}>+ Apply Leave</button>
      </div>

      <div className="card">
        <div className="tw">
          <table>
            <thead><tr><th>Employee</th><th>Type</th><th>From</th><th>To</th><th>Days</th><th>Reason</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map(l=>(
                <tr key={l.id}>
                  <td style={{fontFamily:"Syne",fontWeight:700,fontSize:11}}>{l.employee}</td>
                  <td style={{fontSize:10,color:"var(--muted)"}}>{l.type}</td>
                  <td style={{fontSize:10}}>{fmtDate(l.from)}</td>
                  <td style={{fontSize:10}}>{fmtDate(l.to)}</td>
                  <td><span className="badge bb">{l.days}d</span></td>
                  <td style={{fontSize:10,color:"var(--muted)",maxWidth:120,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{l.reason||"—"}</td>
                  <td><Badge status={l.status} /></td>
                  <td>
                    <div style={{display:"flex",gap:5}}>
                      {l.status==="Pending"&&<><button className="btn bg2c bsm" onClick={()=>updateStatus(l.id,"Approved")}>✓</button><button className="btn bd bsm" onClick={()=>updateStatus(l.id,"Rejected")}>✕</button></>}
                      <button className="btn bo bsm" onClick={()=>del(l.id)}>🗑</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showApply && (
        <Modal title="Apply for Leave" sub="Submit a leave request for review" onClose={()=>setShowApply(false)}
          actions={<><button className="btn bo" onClick={()=>setShowApply(false)}>Cancel</button><button className="btn bp" onClick={handleApply}>Submit</button></>}>
          <Field label="Employee">
            <select className="fi" value={form.employeeId} onChange={e=>setForm({...form,employeeId:e.target.value})}>
              {employees.map(e=><option key={e.id} value={e.id}>{e.name}</option>)}
            </select>
          </Field>
          <Field label="Leave Type">
            <select className="fi" value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
              {LTYPES.map(t=><option key={t}>{t}</option>)}
            </select>
          </Field>
          <div className="g2">
            <Field label="From"><input className="fi" type="date" value={form.from} onChange={e=>setForm({...form,from:e.target.value})} /></Field>
            <Field label="To"><input className="fi" type="date" value={form.to} onChange={e=>setForm({...form,to:e.target.value})} /></Field>
          </div>
          {form.from&&form.to&&<div className="notice">Duration: <strong>{computeDays(form.from,form.to)} day(s)</strong></div>}
          <Field label="Reason"><textarea className="fi" placeholder="Brief reason…" value={form.reason} onChange={e=>setForm({...form,reason:e.target.value})} /></Field>
        </Modal>
      )}
    </div>
  );
}

// ─── PAYROLL ──────────────────────────────────────────────────────────────────
const MO = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

function Payroll({ employees, apiMode }) {
  const [month, setMonth] = useState(2);
  const [year, setYear] = useState(2025);
  const [records, setRecords] = useState(() =>
    employees.filter(e=>e.status==="Active").map(e => {
      const base = e.salary/12;
      const bonus = 300+Math.floor(Math.random()*900);
      const ded = 200+Math.floor(Math.random()*300);
      return { id:e.id, employee:e, base:Math.round(base), bonus, ded, net:Math.round(base+bonus-ded), status:"Processed" };
    })
  );

  const generate = () => {
    const r = employees.filter(e=>e.status==="Active").map(e => {
      const base = e.salary/12;
      const bonus = 300+Math.floor(Math.random()*900);
      const ded = 200+Math.floor(Math.random()*300);
      return { id:e.id, employee:e, base:Math.round(base), bonus, ded, net:Math.round(base+bonus-ded), status:"Processed" };
    });
    setRecords(r);
  };

  const [apiRecords, setApiRecords] = useState([]);
  useEffect(() => {
    if (!apiMode) return;
    api.payroll.list().then(setApiRecords).catch(() => {});
  }, [apiMode]);

  const generateApi = async () => {
    const ym = `${year}-${String(month).padStart(2, "0")}`;
    for (const emp of employees.filter(e => e.status === "Active")) {
      await api.payroll.create({
        employee_id: emp.id,
        month: ym,
        basic_salary: emp.salary || 0,
        allowances: 0,
        deductions: 0,
      });
    }
    const data = await api.payroll.list();
    setApiRecords(data);
  };

  const tb = records.reduce((a,p)=>a+p.base,0);
  const tbo = records.reduce((a,p)=>a+p.bonus,0);
  const td = records.reduce((a,p)=>a+p.ded,0);
  const tn = records.reduce((a,p)=>a+p.net,0);

  const deptPay = {};
  records.forEach(p=>{ const d=p.employee.dept; deptPay[d]=(deptPay[d]||0)+p.net; });
  const maxDp = Math.max(...Object.values(deptPay),1);

  if (apiMode) {
    const ym = `${year}-${String(month).padStart(2, "0")}`;
    const rows = apiRecords.filter(r => r.month === ym);
    const tb = rows.reduce((a,p)=>a+(p.basic_salary||0),0);
    const tbo = rows.reduce((a,p)=>a+(p.allowances||0),0);
    const td = rows.reduce((a,p)=>a+(p.deductions||0),0);
    const tn = rows.reduce((a,p)=>a+(p.net_salary||0),0);

    return (
      <div className="fa">
        <div style={{display:"flex",gap:9,marginBottom:14,alignItems:"center"}}>
          <select className="fi" style={{width:110}} value={month} onChange={e=>setMonth(Number(e.target.value))}>
            {MO.map((m,i)=><option key={i+1} value={i+1}>{m}</option>)}
          </select>
          <select className="fi" style={{width:95}} value={year} onChange={e=>setYear(Number(e.target.value))}>
            {[2023,2024,2025,2026].map(y=><option key={y}>{y}</option>)}
          </select>
          <button className="btn bp" onClick={generateApi}>⚡ Generate Payroll</button>
          <span style={{fontSize:10,color:"var(--muted)",marginLeft:"auto"}}>{rows.length} records</span>
        </div>

        <div className="g4 mb18">
          {[["Base Salaries",fmtMoney(tb),"var(--accent)"],["Bonuses",fmtMoney(tbo),"var(--green)"],["Deductions",fmtMoney(td),"var(--red)"],["Net Payroll",fmtMoney(tn),"var(--accent2)"]].map(([l,v,c])=>(
            <div key={l} className="sc" style={{"--ac":c}}>
              <div className="sl">{l}</div>
              <div className="sv" style={{color:c,fontSize:20}}>{v}</div>
              <div style={{fontSize:9,color:"var(--muted)",marginTop:3}}>{MO[month-1]} {year}</div>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="tw">
            <table>
              <thead><tr><th>Employee</th><th>Month</th><th>Base</th><th>Allow</th><th>Deduct</th><th>Net</th></tr></thead>
              <tbody>
                {rows.map(p=>{
                  const emp = employees.find(e => e.id === p.employee_id);
                  return (
                    <tr key={p.id}>
                      <td>{emp?.name || p.employee_id}</td>
                      <td>{p.month}</td>
                      <td>{fmtMoney(p.basic_salary || 0)}</td>
                      <td style={{color:"var(--green)"}}>+{fmtMoney(p.allowances || 0)}</td>
                      <td style={{color:"var(--red)"}}>-{fmtMoney(p.deductions || 0)}</td>
                      <td style={{fontFamily:"Syne",fontWeight:800,color:"var(--accent)",fontSize:12}}>{fmtMoney(p.net_salary || 0)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fa">
      <div style={{display:"flex",gap:9,marginBottom:14,alignItems:"center"}}>
        <select className="fi" style={{width:110}} value={month} onChange={e=>setMonth(Number(e.target.value))}>
          {MO.map((m,i)=><option key={i+1} value={i+1}>{m}</option>)}
        </select>
        <select className="fi" style={{width:95}} value={year} onChange={e=>setYear(Number(e.target.value))}>
          {[2023,2024,2025,2026].map(y=><option key={y}>{y}</option>)}
        </select>
        <button className="btn bp" onClick={generate}>⚡ Generate Payroll</button>
        <span style={{fontSize:10,color:"var(--muted)",marginLeft:"auto"}}>{records.length} employees processed</span>
      </div>

      <div className="g4 mb18">
        {[["Base Salaries",fmtMoney(tb),"var(--accent)"],["Bonuses",fmtMoney(tbo),"var(--green)"],["Deductions",fmtMoney(td),"var(--red)"],["Net Payroll",fmtMoney(tn),"var(--accent2)"]].map(([l,v,c])=>(
          <div key={l} className="sc" style={{"--ac":c}}>
            <div className="sl">{l}</div>
            <div className="sv" style={{color:c,fontSize:20}}>{v}</div>
            <div style={{fontSize:9,color:"var(--muted)",marginTop:3}}>{MO[month-1]} {year}</div>
          </div>
        ))}
      </div>

      <div className="g2">
        <div className="card">
          <div className="tw">
            <table>
              <thead><tr><th>Employee</th><th>Dept</th><th>Base</th><th>Bonus</th><th>Deduct</th><th>Net</th></tr></thead>
              <tbody>
                {records.map(p=>(
                  <tr key={p.id}>
                    <td>
                      <div style={{display:"flex",alignItems:"center",gap:7}}>
                        <Av name={p.employee.name} dept={p.employee.dept} size={26} />
                        <div>
                          <div style={{fontFamily:"Syne",fontWeight:700,fontSize:11}}>{p.employee.name.split(" ")[0]}</div>
                          <div style={{fontSize:9,color:"var(--muted)"}}>{p.employee.role}</div>
                        </div>
                      </div>
                    </td>
                    <td><span style={{color:DEPT_COLORS[p.employee.dept]||"var(--accent)",fontSize:10}}>{p.employee.dept.slice(0,4)}</span></td>
                    <td style={{fontSize:10}}>{fmtMoney(p.base)}</td>
                    <td style={{fontSize:10,color:"var(--green)"}}>+{fmtMoney(p.bonus)}</td>
                    <td style={{fontSize:10,color:"var(--red)"}}>-{fmtMoney(p.ded)}</td>
                    <td style={{fontFamily:"Syne",fontWeight:800,color:"var(--accent)",fontSize:12}}>{fmtMoney(p.net)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="card">
          <div className="ct">Payroll by Department</div>
          <div className="cs">Net distribution</div>
          {Object.entries(deptPay).map(([dept,amt])=>(
            <div key={dept} style={{marginBottom:13}}>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:10,marginBottom:4}}>
                <span style={{color:DEPT_COLORS[dept]||"var(--accent)"}}>{dept}</span>
                <span style={{fontFamily:"Syne",fontWeight:700}}>{fmtMoney(amt)}</span>
              </div>
              <div className="pb"><div className="pf" style={{width:`${(amt/maxDp)*100}%`,background:DEPT_COLORS[dept]||"var(--accent)"}} /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── RECRUITMENT ──────────────────────────────────────────────────────────────
const emptyJob = { title:"", dept:"Engineering", location:"Remote", applicants:"0", posted:new Date().toISOString().split("T")[0], description:"" };

function Recruitment({ jobs, setJobs, apiMode, refreshFromApi }) {
  const [filter, setFilter] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [form, setForm] = useState(emptyJob);

  const filtered = !filter ? jobs : jobs.filter(j=>j.status===filter);

  const pipeline = [
    {s:"Applied",n:jobs.reduce((a,j)=>a+j.applicants,0),c:"var(--accent)"},
    {s:"Screening",n:Math.floor(jobs.reduce((a,j)=>a+j.applicants,0)*0.38),c:"var(--accent2)"},
    {s:"Interview",n:Math.floor(jobs.reduce((a,j)=>a+j.applicants,0)*0.19),c:"var(--yellow)"},
    {s:"Offer",n:Math.floor(jobs.reduce((a,j)=>a+j.applicants,0)*0.07),c:"var(--orange)"},
    {s:"Hired",n:Math.floor(jobs.reduce((a,j)=>a+j.applicants,0)*0.025),c:"var(--green)"},
  ];

  const addJob = async () => {
    if (!form.title) return;
    if (apiMode) {
      await api.jobs.create({
        title: form.title,
        dept: form.dept,
        location: form.location,
        applicants: Number(form.applicants) || 0,
        status: "Open",
        posted: form.posted,
        description: form.description || null,
      });
      await refreshFromApi();
      setShowNew(false);
      setForm(emptyJob);
      return;
    }
    setJobs([{id:Date.now(),...form,applicants:Number(form.applicants)||0,status:"Open"},...jobs]);
    setShowNew(false); setForm(emptyJob);
  };

  const toggle = async (id) => {
    const job = jobs.find(j => j.id === id);
    if (!job) return;
    if (apiMode) {
      await api.jobs.update(id, { status: job.status === "Open" ? "Closed" : "Open" });
      await refreshFromApi();
      return;
    }
    setJobs(jobs.map(j=>j.id===id?{...j,status:j.status==="Open"?"Closed":"Open"}:j));
  };
  const del = async (id) => {
    if (apiMode) {
      await api.jobs.delete(id);
      await refreshFromApi();
      return;
    }
    setJobs(jobs.filter(j=>j.id!==id));
  };

  return (
    <div className="fa">
      <div style={{display:"flex",gap:10,marginBottom:18}}>
        {pipeline.map((p,i)=>(
          <div key={i} className="card" style={{flex:1,textAlign:"center",padding:14}}>
            <div style={{fontSize:24,fontFamily:"Syne",fontWeight:800,color:p.c}}>{p.n}</div>
            <div style={{fontSize:10,color:"var(--muted)",marginTop:3}}>{p.s}</div>
          </div>
        ))}
      </div>

      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
        <div style={{display:"flex",gap:7}}>
          {[["All",""],["Open","Open"],["Closed","Closed"]].map(([l,v])=>(
            <button key={v} className={`btn bsm ${filter===v?"bp":"bo"}`} onClick={()=>setFilter(v)}>{l}</button>
          ))}
        </div>
        <button className="btn bp" onClick={()=>{setForm(emptyJob);setShowNew(true)}}>+ Post Position</button>
      </div>

      <div style={{display:"flex",flexDirection:"column",gap:9}}>
        {filtered.map(j=>(
          <div key={j.id} className="card card-sm" style={{display:"flex",alignItems:"center",gap:14}}>
            <div style={{flex:1}}>
              <div style={{fontFamily:"Syne",fontWeight:700,fontSize:13}}>{j.title}</div>
              <div style={{fontSize:10,color:"var(--muted)",marginTop:2}}>{j.dept} · {j.location} · Posted {fmtDate(j.posted)}</div>
            </div>
            <div style={{textAlign:"center",minWidth:55}}>
              <div style={{fontFamily:"Syne",fontWeight:800,fontSize:20,color:"var(--accent)"}}>{j.applicants}</div>
              <div style={{fontSize:9,color:"var(--muted)"}}>Applicants</div>
            </div>
            <Badge status={j.status} />
            <button className="btn bo bsm" onClick={()=>toggle(j.id)}>{j.status==="Open"?"Close":"Reopen"}</button>
            <button className="btn bd bsm" onClick={()=>del(j.id)}>✕</button>
          </div>
        ))}
      </div>

      {showNew && (
        <Modal title="Post New Position" sub="Create a new job listing" onClose={()=>setShowNew(false)}
          actions={<><button className="btn bo" onClick={()=>setShowNew(false)}>Cancel</button><button className="btn bp" onClick={addJob}>Post Position</button></>}>
          <Field label="Job Title"><input className="fi" placeholder="e.g. Senior PM" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} /></Field>
          <div className="g2">
            <Field label="Department">
              <select className="fi" value={form.dept} onChange={e=>setForm({...form,dept:e.target.value})}>
                {DEPTS.map(d=><option key={d}>{d}</option>)}
              </select>
            </Field>
            <Field label="Work Type">
              <select className="fi" value={form.location} onChange={e=>setForm({...form,location:e.target.value})}>
                {["Remote","Hybrid","On-site"].map(l=><option key={l}>{l}</option>)}
              </select>
            </Field>
            <Field label="Applicants"><input className="fi" type="number" value={form.applicants} onChange={e=>setForm({...form,applicants:e.target.value})} /></Field>
            <Field label="Posted Date"><input className="fi" type="date" value={form.posted} onChange={e=>setForm({...form,posted:e.target.value})} /></Field>
          </div>
          <Field label="Description"><textarea className="fi" placeholder="Brief job description…" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} /></Field>
        </Modal>
      )}
    </div>
  );
}

// ─── SETTINGS ─────────────────────────────────────────────────────────────────
const SETTINGS_FIELDS = [
  {
    title: "Company Profile",
    sub: "Organization details",
    fields: [
      { key: "company.name", label: "Company Name", type: "text", defaultValue: "CorpIO Technologies" },
      { key: "company.industry", label: "Industry", type: "text", defaultValue: "Software & Technology" },
      { key: "company.founded", label: "Founded", type: "number", defaultValue: "2018" },
      { key: "company.hq", label: "HQ Location", type: "text", defaultValue: "San Francisco, CA" },
    ],
  },
  {
    title: "Leave Policies",
    sub: "Annual entitlements",
    fields: [
      { key: "leave.annual", label: "Annual Leave (days)", type: "number", defaultValue: "20" },
      { key: "leave.sick", label: "Sick Leave (days)", type: "number", defaultValue: "10" },
      { key: "leave.casual", label: "Casual Leave (days)", type: "number", defaultValue: "5" },
      { key: "leave.maternity", label: "Maternity Leave (weeks)", type: "number", defaultValue: "12" },
    ],
  },
  {
    title: "Payroll Config",
    sub: "Processing settings",
    fields: [
      { key: "payroll.cycle", label: "Payroll Cycle", type: "text", defaultValue: "Monthly" },
      { key: "payroll.currency", label: "Currency", type: "text", defaultValue: "USD" },
      { key: "payroll.tax", label: "Tax Rate (%)", type: "number", defaultValue: "22" },
      { key: "payroll.pf", label: "PF (%)", type: "number", defaultValue: "5" },
    ],
  },
  {
    title: "Working Hours",
    sub: "Standard schedule",
    fields: [
      { key: "work.start", label: "Start Time", type: "time", defaultValue: "09:00" },
      { key: "work.end", label: "End Time", type: "time", defaultValue: "18:00" },
      { key: "work.lunch", label: "Lunch Break (mins)", type: "number", defaultValue: "60" },
      { key: "work.days", label: "Work Days", type: "text", defaultValue: "Mon–Fri" },
    ],
  },
];

function Settings({ settingsData, setSettingsData, apiMode }) {
  const [saved, setSaved] = useState(false);

  const getValue = (key, fallback) => settingsData[key] ?? fallback;
  const setValue = (key, value) => setSettingsData(prev => ({ ...prev, [key]: value }));

  const handleSave = async () => {
    if (!apiMode) {
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
      return;
    }
    const payload = Object.entries(settingsData).map(([key, value]) => ({ key, value: String(value) }));
    await api.settings.save(payload);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => setSettingsData({});

  return (
    <div className="fa">
      <div className="g2">
        {SETTINGS_FIELDS.map(section => (
          <div key={section.title} className="card">
            <div className="ct">{section.title}</div>
            <div className="cs">{section.sub}</div>
            {section.fields.map(field => (
              <div key={field.key} className="fg">
                <label className="fl">{field.label}</label>
                <input
                  className="fi"
                  type={field.type}
                  value={getValue(field.key, field.defaultValue)}
                  onChange={(e) => setValue(field.key, e.target.value)}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
      <div style={{marginTop:16,display:"flex",justifyContent:"flex-end",gap:9,alignItems:"center"}}>
        {saved && <span style={{color:"var(--green)",fontSize:11}}>✓ Saved!</span>}
        <button className="btn bo" onClick={handleReset}>Reset</button>
        <button className="btn bp" style={{padding:"9px 22px"}} onClick={handleSave}>Save Changes</button>
      </div>
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
const PAGES = [
  {id:"dashboard",label:"Dashboard",icon:"▦"},
  {id:"employees",label:"Employees",icon:"◎"},
  {id:"attendance",label:"Attendance",icon:"◈"},
  {id:"leave",label:"Leave",icon:"◇"},
  {id:"payroll",label:"Payroll",icon:"◆"},
  {id:"recruitment",label:"Recruitment",icon:"◉"},
  {id:"settings",label:"Settings",icon:"◌"},
];

function LegacyApp() {
  const [page, setPage] = useState("dashboard");
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);
  const [leaves, setLeaves] = useState(INITIAL_LEAVES);
  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [departments, setDepartments] = useState([]);
  const [apiMode, setApiMode] = useState(false);
  const [dashboardStats, setDashboardStats] = useState(null);
  const [settingsData, setSettingsData] = useState({});
  const [showLogin, setShowLogin] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: "admin@hrms.com", password: "admin123" });
  const [loginError, setLoginError] = useState("");
  const [isAuthed, setIsAuthed] = useState(!!localStorage.getItem("hrms_token"));

  const refreshFromApi = async () => {
    try {
      const [deptData, empData, leaveData, jobData, settingData, stats] = await Promise.all([
        api.departments.list(),
        api.employees.list(),
        api.leave.list(),
        api.jobs.list(),
        api.settings.list(),
        api.dashboard.get(),
      ]);
      setDepartments(deptData);
      const deptMap = Object.fromEntries(deptData.map(d => [d.id, d.name]));
      const empUi = empData.map(e => ({
        id: e.id,
        name: `${e.first_name} ${e.last_name}`.trim(),
        role: e.designation || "",
        dept: deptMap[e.department_id] || "Engineering",
        salary: Number(e.salary || 0),
        status: e.status === "active" ? "Active" : "Inactive",
        email: e.email,
        phone: e.phone || "",
        joined: e.joining_date || "",
      }));
      setEmployees(empUi);
      const empNameMap = Object.fromEntries(empUi.map(e => [e.id, e.name]));
      const leaveUi = leaveData.map(l => {
        const days = Math.max(1, Math.ceil((new Date(l.end_date) - new Date(l.start_date)) / 86400000) + 1);
        const status = (l.status || "pending");
        return {
          id: l.id,
          employeeId: l.employee_id,
          employee: empNameMap[l.employee_id] || "Unknown",
          type: l.leave_type,
          from: l.start_date,
          to: l.end_date,
          days,
          status: status.charAt(0).toUpperCase() + status.slice(1),
          reason: l.reason || "",
        };
      });
      setLeaves(leaveUi);
      setJobs(jobData.map(j => ({
        id: j.id,
        title: j.title,
        dept: j.dept,
        location: j.location,
        applicants: j.applicants || 0,
        status: j.status || "Open",
        posted: j.posted,
        description: j.description || "",
      })));
      const settingsMap = Object.fromEntries(settingData.map(s => [s.key, s.value]));
      setSettingsData(settingsMap);
      setDashboardStats(stats);
      setApiMode(true);
    } catch (e) {
      setApiMode(false);
      throw e;
    }
  };

  const ensureDeptId = async (deptName) => {
    const existing = departments.find(d => d.name === deptName);
    if (existing) return existing.id;
    const created = await api.departments.create({ name: deptName, description: "" });
    setDepartments(prev => [...prev, created]);
    return created.id;
  };

  useEffect(() => {
    refreshFromApi().catch(() => setApiMode(false));
  }, []);

  const cur = PAGES.find(p=>p.id===page);
  const pending = leaves.filter(l=>l.status==="Pending").length;

  const handleLogin = async () => {
    setLoginError("");
    try {
      const res = await api.auth.login(loginForm.email, loginForm.password);
      localStorage.setItem("hrms_token", res.access_token);
      localStorage.setItem("hrms_user", JSON.stringify(res.user));
      setIsAuthed(true);
      await refreshFromApi();
      setShowLogin(false);
    } catch (e) {
      setLoginError(e.message || "Login failed");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("hrms_token");
    localStorage.removeItem("hrms_user");
    setIsAuthed(false);
    setApiMode(false);
    setDashboardStats(null);
    setDepartments([]);
    setEmployees(INITIAL_EMPLOYEES);
    setLeaves(INITIAL_LEAVES);
    setJobs(INITIAL_JOBS);
  };

  return (
    <>
      <S />
      <div className="hrms">
        <aside className="sb">
          <div className="sb-logo">CORP<span>IO</span><div className="sb-tag">Human Resources Platform</div></div>
          <div style={{flex:1,paddingTop:6,overflowY:"auto"}}>
            <div className="sb-sec">Navigation</div>
            {PAGES.map(p=>(
              <div key={p.id} className={`nav ${page===p.id?"on":""}`} onClick={()=>setPage(p.id)}>
                <span style={{width:14,textAlign:"center",fontSize:13}}>{p.icon}</span>
                {p.label}
                {p.id==="leave"&&pending>0&&<span className="badge by" style={{marginLeft:"auto",padding:"1px 5px"}}>{pending}</span>}
              </div>
            ))}
          </div>
          <div className="sb-bot">
            <div style={{marginBottom:10,padding:"6px 8px",borderRadius:6,background:"rgba(0,212,255,0.07)",border:"1px solid rgba(0,212,255,0.15)",fontSize:9,color:"var(--accent)",textAlign:"center"}}>
              {apiMode ? "✅ API Connected — Live Data" : "🖥️ Preview Mode — No Backend"}
            </div>
            <div className="uchip">
              <div className="uav">SR</div>
              <div style={{flex:1}}>
                <div style={{fontSize:11,fontWeight:600,fontFamily:"Syne"}}>Sofia Russo</div>
                <div style={{fontSize:9,color:"var(--muted)"}}>HR Administrator</div>
              </div>
              <div style={{width:7,height:7,borderRadius:"50%",background:"var(--green)"}} />
            </div>
          </div>
        </aside>

        <main className="main">
          <div className="topbar">
            <div className="tb-title">{cur?.label}</div>
            <div style={{fontSize:9,color:"var(--muted)",marginRight:"auto",marginLeft:10}}>
              CORPIQ HRMS · {new Date().toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric",year:"numeric"})}
            </div>
            {!apiMode && (
              <button className="btn bo bsm" onClick={() => setShowLogin(true)}>
                {isAuthed ? "Reconnect API" : "Login"}
              </button>
            )}
            {apiMode && (
              <>
                <button className="btn bo bsm" onClick={refreshFromApi}>Refresh</button>
                <button className="btn bd bsm" onClick={handleLogout}>Logout</button>
              </>
            )}
            <div style={{display:"flex",alignItems:"center",gap:5,padding:"4px 9px",borderRadius:5,background:"rgba(52,211,153,0.1)",color:"var(--green)",fontSize:9,fontFamily:"Syne",fontWeight:600}}>
              <div style={{width:5,height:5,borderRadius:"50%",background:"var(--green)"}} />
              {apiMode ? "Live API" : "Live Preview"}
            </div>
          </div>

          <div className="content">
            {page==="dashboard"&&<Dashboard employees={employees} leaves={leaves} jobs={jobs} stats={dashboardStats} />}
            {page==="employees"&&(
              <Employees
                employees={employees}
                setEmployees={setEmployees}
                apiMode={apiMode}
                ensureDeptId={ensureDeptId}
                refreshFromApi={refreshFromApi}
              />
            )}
            {page==="attendance"&&<Attendance employees={employees} apiMode={apiMode} />}
            {page==="leave"&&(
              <Leave
                employees={employees}
                leaves={leaves}
                setLeaves={setLeaves}
                apiMode={apiMode}
                refreshFromApi={refreshFromApi}
              />
            )}
            {page==="payroll"&&<Payroll employees={employees} apiMode={apiMode} />}
            {page==="recruitment"&&<Recruitment jobs={jobs} setJobs={setJobs} apiMode={apiMode} refreshFromApi={refreshFromApi} />}
            {page==="settings"&&<Settings settingsData={settingsData} setSettingsData={setSettingsData} apiMode={apiMode} />}
          </div>
        </main>
      </div>
      {showLogin && (
        <Modal
          title="Connect to API"
          sub="Login to use live data"
          onClose={() => setShowLogin(false)}
          actions={
            <>
              <button className="btn bo" onClick={() => setShowLogin(false)}>Cancel</button>
              <button className="btn bp" onClick={handleLogin}>Login</button>
            </>
          }
        >
          <Field label="Email">
            <input className="fi" type="email" value={loginForm.email} onChange={e => setLoginForm({ ...loginForm, email: e.target.value })} />
          </Field>
          <Field label="Password">
            <input className="fi" type="password" value={loginForm.password} onChange={e => setLoginForm({ ...loginForm, password: e.target.value })} />
          </Field>
          {loginError && <div className="notice" style={{color:"var(--red)",borderColor:"rgba(248,113,113,0.2)"}}>{loginError}</div>}
        </Modal>
      )}
    </>
  );
}
