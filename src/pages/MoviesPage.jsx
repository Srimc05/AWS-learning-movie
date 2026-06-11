import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal } from 'lucide-react'
import { useMovies } from '../App.jsx'
import MovieCard from '../components/movie/MovieCard.jsx'

export default function MoviesPage() {
  const { movies } = useMovies()
  const [query, setQuery]       = useState('')
  const [activeGenre, setGenre] = useState('All')

  const genres = useMemo(() => ['All', ...new Set(movies.map(m => m.genre))], [movies])

  const filtered = useMemo(() =>
    movies.filter(m => {
      const q = query.toLowerCase()
      const matchQuery = !q ||
        m.title.toLowerCase().includes(q) ||
        m.director.toLowerCase().includes(q) ||
        m.genre.toLowerCase().includes(q)
      const matchGenre = activeGenre === 'All' || m.genre === activeGenre
      return matchQuery && matchGenre
    }),
    [movies, query, activeGenre]
  )

  return (
    <div className="page-enter">
      {/* Header */}
      <div className="relative px-8 md:px-16 pt-12 pb-6"
           style={{ background: 'linear-gradient(to bottom, rgba(229,9,20,0.04), transparent)' }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-black tracking-tight mb-2">Movies</h1>
          <p className="text-white/50 text-sm mb-6">
            {movies.length} title{movies.length !== 1 ? 's' : ''} in the library
          </p>

          {/* Search */}
          <div className="flex items-center gap-3 bg-[#1c1c2e] border border-white/8
                          rounded-2xl px-4 py-0 max-w-xl mb-5"
               style={{ height: '48px' }}>
            <Search size={16} className="text-white/30 flex-shrink-0" />
            <input
              className="flex-1 bg-transparent outline-none text-sm text-white
                         placeholder-white/30 h-full"
              placeholder="Search movies, directors, genres…"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
            {query && (
              <button onClick={() => setQuery('')} className="text-white/30 hover:text-white text-lg leading-none">
                ×
              </button>
            )}
          </div>

          {/* Genre filters */}
          <div className="flex items-center gap-2 flex-wrap">
            <SlidersHorizontal size={14} className="text-white/30 mr-1" />
            {genres.map(g => (
              <button
                key={g}
                onClick={() => setGenre(g)}
                className={`text-xs font-medium px-4 py-1.5 rounded-full border transition-all duration-200 ${
                  activeGenre === g
                    ? 'bg-accent border-accent text-white'
                    : 'bg-white/4 border-white/8 text-white/50 hover:text-white hover:bg-white/8'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Grid */}
      <div className="px-8 md:px-16 pb-16">
        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24 text-white/30"
          >
            <p className="text-5xl mb-4">🔍</p>
            <p className="text-lg font-medium mb-2">No results found</p>
            <p className="text-sm">Try a different search term or genre</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {filtered.map((m, i) => <MovieCard key={m.id} movie={m} index={i} />)}
          </div>
        )}
      </div>
    </div>
  )
}
