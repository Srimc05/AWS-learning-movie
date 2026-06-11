import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Film, Menu, X, LogOut, Shield } from 'lucide-react'
import { useAuth } from '../../App.jsx'

const NAV_LINKS = [
  { label: 'Home',   to: '/' },
  { label: 'Movies', to: '/movies' },
]

export default function Navbar() {
  const { user, setUser } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMobileOpen(false), [location.pathname])

  const logout = () => {
    setUser(null)
    navigate('/')
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-dark shadow-xl' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-screen-xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-black text-xl tracking-tight">
          <Film size={22} className="text-accent" />
          DISTRICT<span className="text-accent">.</span>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                location.pathname === to
                  ? 'text-white bg-white/8'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              {label}
            </Link>
          ))}
          {user && (
            <Link
              to="/admin"
              className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-all duration-200 ${
                location.pathname === '/admin'
                  ? 'text-accent bg-accent/10'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Shield size={14} />
              Admin
            </Link>
          )}
        </div>

        {/* Desktop right */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <span className="text-sm text-white/50">Hi, {user.name}</span>
              <button onClick={logout} className="btn-ghost flex items-center gap-2 text-sm">
                <LogOut size={14} />
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="/login"  className="btn-ghost text-sm">Sign In</Link>
              <Link to="/signup" className="btn-primary text-sm">Join Free</Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-lg bg-white/5 text-white"
          onClick={() => setMobileOpen(v => !v)}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden glass-dark border-t border-white/5 px-6 py-4 flex flex-col gap-2"
          >
            {NAV_LINKS.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                className="text-sm font-medium text-white/70 hover:text-white py-2"
              >
                {label}
              </Link>
            ))}
            {user && (
              <Link to="/admin" className="text-sm font-medium text-accent py-2 flex items-center gap-2">
                <Shield size={14} /> Admin
              </Link>
            )}
            <div className="border-t border-white/5 pt-3 flex flex-col gap-2 mt-1">
              {user ? (
                <button onClick={logout} className="btn-ghost text-sm w-full text-center">Sign Out</button>
              ) : (
                <>
                  <Link to="/login"  className="btn-ghost text-sm text-center">Sign In</Link>
                  <Link to="/signup" className="btn-primary text-sm text-center">Join Free</Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
