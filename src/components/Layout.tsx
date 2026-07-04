import React from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { FileText, Plus, LayoutDashboard, Sparkles, LogOut } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function Layout() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 bg-slate-900/80 border-r border-slate-800 flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Sparkles size={18} className="text-white" />
            </div>
            <div>
              <h1 className="font-display text-lg text-white leading-tight">ResumeBuilder</h1>
              <p className="text-xs text-slate-500">Build your career</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1">
          <NavLink
            to="/dashboard"
            end
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`
            }
          >
            <LayoutDashboard size={16} />
            My Resumes
          </NavLink>
          <NavLink
            to="/builder"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`
            }
          >
            <Plus size={16} />
            New Resume
          </NavLink>
        </nav>

        {/* User / Footer */}
        <div className="p-4 border-t border-slate-800">
          <div className="flex flex-col gap-2">
            {user ? (
              <>
                <NavLink
                  to="/profile"
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-slate-800 text-white'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    }`
                  }
                >
                  <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-xs text-white shrink-0 overflow-hidden shadow-inner">
                    {user.avatar_url ? (
                      <img src={user.avatar_url} alt="Profile" className="h-full w-full object-cover" />
                    ) : (
                      user.full_name?.charAt(0) || user.email?.charAt(0)?.toUpperCase() || 'U'
                    )}
                  </div>
                  <div className="flex flex-col overflow-hidden">
                    <span className="truncate">{user.full_name || user.username || 'Profile'}</span>
                    {user.email && <span className="text-[10px] text-slate-500 truncate">{user.email}</span>}
                  </div>
                </NavLink>
                <button
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200 w-full text-left"
                >
                  <LogOut size={16} className="text-red-500" />
                  Sign out
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => navigate('/login')}
                  className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-all duration-200 w-full"
                >
                  Log in
                </button>
                <button
                  onClick={() => navigate('/register')}
                  className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white border border-slate-700 hover:bg-slate-800 transition-all duration-200 w-full"
                >
                  Sign up
                </button>
              </>
            )}
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}
