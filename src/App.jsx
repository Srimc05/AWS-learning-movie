import React, { createContext, useContext, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/layout/Navbar.jsx'
import Toast from './components/ui/Toast.jsx'
import HomePage from './pages/HomePage.jsx'
import MoviesPage from './pages/MoviesPage.jsx'
import MovieDetailPage from './pages/MovieDetailPage.jsx'
import AdminPage from './pages/AdminPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import SignupPage from './pages/SignupPage.jsx'
import { initialMovies } from './data/movies.js'

/* ── Global contexts ───────────────────────────────── */
export const AuthContext = createContext(null)
export const MovieContext = createContext(null)
export const ToastContext = createContext(null)

export function useAuth()  { return useContext(AuthContext) }
export function useMovies(){ return useContext(MovieContext) }
export function useToast() { return useContext(ToastContext) }

/* ── Protected route wrapper ───────────────────────── */
function Protected({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

export default function App() {
  const [user, setUser]     = useState(null)
  const [movies, setMovies] = useState(initialMovies)
  const [toast, setToast]   = useState(null)

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const addMovie    = (m) => setMovies(prev => [...prev, { ...m, id: crypto.randomUUID(), rating: 7.5, createdAt: new Date().toISOString() }])
  const updateMovie = (id, data) => setMovies(prev => prev.map(m => m.id === id ? { ...m, ...data } : m))
  const deleteMovie = (id) => setMovies(prev => prev.filter(m => m.id !== id))

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      <MovieContext.Provider value={{ movies, addMovie, updateMovie, deleteMovie }}>
        <ToastContext.Provider value={{ showToast }}>
          <div className="min-h-screen bg-[#0a0a0f]">
            <Navbar />
            <Routes>
              <Route path="/"         element={<HomePage />} />
              <Route path="/movies"   element={<MoviesPage />} />
              <Route path="/movies/:id" element={<MovieDetailPage />} />
              <Route path="/login"    element={<LoginPage />} />
              <Route path="/signup"   element={<SignupPage />} />
              <Route path="/admin"    element={<Protected><AdminPage /></Protected>} />
              <Route path="*"         element={<Navigate to="/" replace />} />
            </Routes>
            {toast && <Toast message={toast.message} type={toast.type} />}
          </div>
        </ToastContext.Provider>
      </MovieContext.Provider>
    </AuthContext.Provider>
  )
}
