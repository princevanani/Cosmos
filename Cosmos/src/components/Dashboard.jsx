import { useState } from 'react'
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import './Dashboard.css'
import { clearAuthToken } from '../auth/auth'

const Dashboard = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [expandedGroups, setExpandedGroups] = useState({
    work: true,
    configuration: true,
    settings: true,
    others: true
  })

  const menuGroups = [
    {
      id: 'work',
      label: 'Work',
      icon: '💼',
      items: [
        { path: '/transactions', label: 'Transactions', icon: '📊' },
        { path: '/master', label: 'Master', icon: '📋' },
        { path: '/parameters', label: 'Parameters', icon: '⚙️' },
        { path: '/approval', label: 'Approval', icon: '✅' },
        { path: '/reporting', label: 'Reporting', icon: '📈' },
      ]
    },
    {
      id: 'configuration',
      label: 'Configuration',
      icon: '🔧',
      items: [
        { path: '/my-business', label: 'My Business', icon: '🏢' },
        { path: '/category', label: 'Category', icon: '📁' },
        { path: '/charge-template', label: 'Charge Template', icon: '💰' },
        { path: '/packing-type', label: 'Packing Type', icon: '📦' },
      ]
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: '⚙️',
      items: [
        { path: '/users', label: 'Users', icon: '👥' },
        { path: '/role-and-rights', label: 'Role And Rights', icon: '🔐' },
        { path: '/forms', label: 'Forms', icon: '📝' },
        { path: '/dashboard-settings', label: 'Dashboard', icon: '📊' },
        { path: '/other-settings', label: 'Other Settings', icon: '🔧' },
      ]
    },
    {
      id: 'others',
      label: 'Others',
      icon: '📌',
      items: [
        { path: '/latest-update', label: 'Latest Update', icon: '🆕' },
      ]
    }
  ]

  const toggleGroup = (groupId) => {
    setExpandedGroups(prev => ({
      ...prev,
      [groupId]: !prev[groupId]
    }))
  }

  const isActivePath = (path) => {
    return location.pathname === path
  }

  const onLogout = () => {
    clearAuthToken()
    navigate('/login', { replace: true })
  }

  return (
    <div className="dashboard">
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <h2>APES</h2>
          <button 
            className="toggle-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? '◀' : '▶'}
          </button>
        </div>
        <nav className="sidebar-nav">
          {menuGroups.map((group) => (
            <div key={group.id} className="menu-group">
              <button
                className="group-header"
                onClick={() => toggleGroup(group.id)}
                disabled={!sidebarOpen}
              >
                <span className="group-icon">{group.icon}</span>
                {sidebarOpen && (
                  <>
                    <span className="group-label">{group.label}</span>
                    <span className="group-arrow">
                      {expandedGroups[group.id] ? '▼' : '▶'}
                    </span>
                  </>
                )}
              </button>
              {expandedGroups[group.id] && (
                <div className="group-items">
                  {group.items.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`nav-item ${isActivePath(item.path) ? 'active' : ''}`}
                    >
                      <span className="nav-icon">{item.icon}</span>
                      {sidebarOpen && <span className="nav-label">{item.label}</span>}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </aside>
      <main className="main-content">
        <header className="top-header">
          <h1>Dashboard</h1>
          <button className="toggle-btn" onClick={onLogout}>
            Logout
          </button>
        </header>
        <div className="content-area">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default Dashboard
