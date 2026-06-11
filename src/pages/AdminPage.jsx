import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Film, Users, BarChart2, Settings, Plus, Pencil, Trash2, Shield } from 'lucide-react'
import { useMovies, useToast } from '../App.jsx'
import Modal from '../components/ui/Modal.jsx'
import MovieForm from '../components/movie/MovieForm.jsx'

const SIDEBAR_ITEMS = [
  { icon: Film,     label: 'Movies',    id: 'movies' },
  { icon: Users,    label: 'Users',     id: 'users' },
  { icon: BarChart2, label: 'Analytics', id: 'analytics' },
  { icon: Settings, label: 'Settings',  id: 'settings' },
]

export default function AdminPage() {
  const { movies, addMovie, updateMovie, deleteMovie } = useMovies()
  const { showToast } = useToast()
  const [activeTab, setActiveTab] = useState('movies')
  const [addOpen, setAddOpen]     = useState(false)
  const [editMovie, setEditMovie] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const handleAdd = (data) => {
    addMovie(data)
    showToast('Movie added successfully!')
    setAddOpen(false)
  }

  const handleEdit = (data) => {
    updateMovie(editMovie.id, data)
    showToast('Movie updated!')
    setEditMovie(null)
  }

  const handleDelete = (id) => {
    deleteMovie(id)
    showToast('Movie deleted', 'error')
    setDeleteConfirm(null)
  }

  const avgRating = movies.length
    ? (movies.reduce((a, m) => a + (m.rating || 8.8), 0) / movies.length).toFixed(1)
    : '—'

  const stats = [
    { label: 'Total Movies', value: movies.length, change: 'Active library',   color: 'text-white' },
    { label: 'Genres',       value: new Set(movies.map(m => m.genre)).size, change: 'Categories', color: 'text-white' },
    { label: 'Avg Rating',   value: `★ ${avgRating}`, change: 'Based on catalog', color: 'text-gold' },
    { label: 'Latest',       value: movies.at(-1)?.title?.slice(0, 12) || '—', change: 'Most recent', color: 'text-accent-light' },
  ]

  return (
    <div className="page-enter flex min-h-[calc(100vh-64px)]">
      {/* ── Sidebar ─── */}
      <aside className="hidden md:flex flex-col w-[220px] bg-[#111118] border-r border-white/5 pt-6 flex-shrink-0">
        <div className="px-6 pb-5 border-b border-white/5 mb-2">
          <div className="flex items-center gap-2 mb-1">
            <Shield size={14} className="text-accent" />
            <span className="text-xs font-bold text-white/50 uppercase tracking-wider">Admin</span>
          </div>
          <p className="font-bold text-sm">District CMS</p>
        </div>

        {SIDEBAR_ITEMS.map(({ icon: Icon, label, id }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`sidebar-item ${activeTab === id ? 'active' : ''}`}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </aside>

      {/* ── Main ─── */}
      <main className="flex-1 p-6 md:p-8 overflow-auto">
        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="stat-card"
            >
              <p className="text-xs text-white/40 uppercase tracking-wider font-semibold mb-2">{s.label}</p>
              <p className={`text-2xl font-black mb-1 ${s.color}`}>{s.value}</p>
              <p className="text-xs text-green-400">{s.change}</p>
            </motion.div>
          ))}
        </div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card border border-white/5 rounded-2xl overflow-hidden"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
            <h3 className="font-semibold text-base">Movie Library</h3>
            <button
              onClick={() => setAddOpen(true)}
              className="btn-primary flex items-center gap-2 text-xs py-2 px-4"
            >
              <Plus size={14} />
              Add Movie
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  {['Title', 'Director', 'Genre', 'Year', 'Rating', 'Actions'].map(h => (
                    <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-white/30 uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {movies.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-16 text-center text-white/30">
                      <p className="text-4xl mb-3">🎬</p>
                      No movies yet. Add one!
                    </td>
                  </tr>
                ) : (
                  movies.map((m, i) => (
                    <motion.tr
                      key={m.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.04 }}
                      className="border-b border-white/[0.04] hover:bg-white/[0.03] transition-colors"
                    >
                      <td className="px-6 py-3.5 font-medium text-white">{m.title}</td>
                      <td className="px-6 py-3.5 text-white/60">{m.director}</td>
                      <td className="px-6 py-3.5">
                        <span className="genre-tag">{m.genre}</span>
                      </td>
                      <td className="px-6 py-3.5 text-white/60">{m.releaseYear}</td>
                      <td className="px-6 py-3.5 text-gold font-semibold">★ {m.rating || '—'}</td>
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setEditMovie(m)}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium
                                       text-blue-400 border border-blue-400/20 hover:bg-blue-400/10 transition-colors"
                          >
                            <Pencil size={11} />
                            Edit
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(m)}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium
                                       text-red-400 border border-red-400/20 hover:bg-red-400/10 transition-colors"
                          >
                            <Trash2 size={11} />
                            Delete
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      </main>

      {/* ── Add Modal ─── */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add Movie">
        <MovieForm onSubmit={handleAdd} submitLabel="Add Movie" />
      </Modal>

      {/* ── Edit Modal ─── */}
      <Modal open={!!editMovie} onClose={() => setEditMovie(null)} title="Edit Movie">
        {editMovie && (
          <MovieForm initial={editMovie} onSubmit={handleEdit} submitLabel="Save Changes" />
        )}
      </Modal>

      {/* ── Delete Confirm Modal ─── */}
      <Modal open={!!deleteConfirm} onClose={() => setDeleteConfirm(null)} title="Delete Movie">
        {deleteConfirm && (
          <div>
            <p className="text-white/70 mb-2">
              Are you sure you want to delete <span className="text-white font-semibold">"{deleteConfirm.title}"</span>?
            </p>
            <p className="text-white/40 text-sm mb-6">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button
                onClick={() => handleDelete(deleteConfirm.id)}
                className="flex-1 bg-accent hover:bg-accent-hover text-white font-semibold
                           rounded-xl py-2.5 text-sm transition-colors"
              >
                Delete
              </button>
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 btn-ghost text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
