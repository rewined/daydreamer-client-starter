import { Outlet, NavLink } from 'react-router-dom'
import { Home, LogOut } from 'lucide-react'
import useAuth from '@/hooks/useAuth'

const navItems = [
  { to: '/', icon: Home, label: 'Home' },
]

export default function Layout() {
  const { user, signOut } = useAuth()

  return (
    <div className="min-h-screen bg-surface-50 flex">
      {/* Sidebar */}
      <aside className="w-56 bg-white border-r border-surface-200 flex flex-col">
        <div className="p-4 border-b border-surface-100">
          <h1 className="text-sm font-semibold text-earth-800">Client App</h1>
        </div>
        <nav className="flex-1 p-3 space-y-0.5">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-earth-50 text-earth-700 font-medium'
                    : 'text-earth-400 hover:text-earth-600 hover:bg-surface-50'
                }`
              }
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="p-3 border-t border-surface-100">
          <div className="flex items-center justify-between px-2">
            <span className="text-xs text-earth-400 truncate">{user?.email}</span>
            <button onClick={signOut} className="text-earth-300 hover:text-earth-600">
              <LogOut size={14} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
