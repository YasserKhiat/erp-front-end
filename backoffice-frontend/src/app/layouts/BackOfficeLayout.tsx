import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../modules/auth/AuthContext'

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/orders', label: 'Commandes' },
  { to: '/reservations', label: 'Reservations' },
  { to: '/inventory', label: 'Inventaire' },
  { to: '/tables', label: 'Tables' },
]

export function BackOfficeLayout() {
  const { logout, role, userEmail } = useAuth()
  const navigate = useNavigate()
  const today = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })

  const onLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="shell">
      <aside className="sidebar">
        <Link to="/dashboard" className="brand">
          <span className="brand-mark" />
          <span>
            ERP Back-Office
            <small>Admin Console</small>
          </span>
        </Link>
        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? 'active' : '')}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="main">
        <header className="topbar">
          <div className="topbar-title">
            <h1>Back-Office</h1>
            <p className="role">{today}</p>
          </div>
          <div className="topbar-actions">
            <div className="user-chip">
              <strong>{role ?? 'UNKNOWN'}</strong>
              <span>{userEmail ?? '-'}</span>
            </div>
            <button type="button" onClick={onLogout}>
              Se deconnecter
            </button>
          </div>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
