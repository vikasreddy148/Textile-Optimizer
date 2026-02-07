import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import LoginModal from './LoginModal'
import SignupModal from './SignupModal'

export default function Navbar() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const [showLogin, setShowLogin] = useState(false)
  const [showSignup, setShowSignup] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)

  const navLinks = [
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/orders', label: 'Orders' },
    { path: '/schedule', label: 'Schedule' },
    { path: '/simulation', label: 'Simulation' },
  ]

  const isAppRoute = ['/dashboard', '/orders', '/schedule', '/simulation'].includes(location.pathname) || location.pathname.startsWith('/simulation/')

  return (
    <>
      <nav className="bg-stone-900 text-stone-100 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to={user ? '/dashboard' : '/'} className="flex items-center gap-2">
                <span className="text-2xl font-display font-semibold tracking-tight">
                  Textile Optimizer
                </span>
              </Link>
            </div>
            <div className="flex items-center gap-2">
              {user ? (
                <>
                  {isAppRoute && (
                    <div className="hidden sm:flex gap-1">
                      {navLinks.map(({ path, label }) => (
                        <Link
                          key={path}
                          to={path}
                          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                            location.pathname === path
                              ? 'bg-stone-700 text-amber-100'
                              : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                          }`}
                        >
                          {label}
                        </Link>
                      ))}
                    </div>
                  )}
                  <div className="relative">
                    <button
                      onClick={() => setShowUserMenu(!showUserMenu)}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-stone-800"
                    >
                      <span className="hidden sm:inline text-stone-300">{user.name}</span>
                      <div className="w-8 h-8 rounded-full bg-amber-500 text-stone-900 font-semibold flex items-center justify-center text-sm">
                        {user.name?.charAt(0)?.toUpperCase() || 'U'}
                      </div>
                      <svg className="w-4 h-4 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {showUserMenu && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setShowUserMenu(false)} />
                        <div className="absolute right-0 mt-1 w-48 py-2 bg-stone-800 rounded-xl shadow-xl z-20 border border-stone-700">
                          <div className="px-4 py-2 border-b border-stone-700">
                            <p className="text-sm font-medium text-white truncate">{user.name}</p>
                            <p className="text-xs text-stone-400 truncate">{user.email}</p>
                          </div>
                          <button
                            onClick={() => {
                              logout()
                              setShowUserMenu(false)
                            }}
                            className="w-full px-4 py-2 text-left text-sm text-red-400 hover:bg-stone-700 rounded-b-xl"
                          >
                            Sign out
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowLogin(true)}
                    className="px-4 py-2 rounded-lg font-medium text-stone-300 hover:bg-stone-800 hover:text-white transition-colors"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => setShowSignup(true)}
                    className="px-4 py-2 rounded-lg font-medium bg-amber-500 text-stone-900 hover:bg-amber-400 transition-colors"
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} />
      <SignupModal isOpen={showSignup} onClose={() => setShowSignup(false)} />
    </>
  )
}
