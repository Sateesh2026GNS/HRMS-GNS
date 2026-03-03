import './Layout.css'
import { useAuth } from '../context/AuthContext'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: '◉' },
  { id: 'departments', label: 'Departments', icon: '▣' },
  { id: 'employees', label: 'Employees', icon: '◈' },
  { id: 'attendance', label: 'Attendance', icon: '◇' },
  { id: 'leave', label: 'Leave', icon: '○' },
  { id: 'payroll', label: 'Payroll', icon: '₹' },
]

export default function Layout({ activePage, onNavigate, children }) {
  const { user, logout } = useAuth()
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="logo">
          <span className="logo-icon">HR</span>
          <span className="logo-text">HRMS</span>
        </div>
        <nav className="nav">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activePage === item.id ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <span className="user-role">{user?.name || user?.email || 'user'} • {user?.role || 'user'}</span>
          <button className="btn-sm" onClick={logout}>Logout</button>
        </div>
      </aside>
      <main className="main">
        {children}
      </main>
    </div>
  )
}
