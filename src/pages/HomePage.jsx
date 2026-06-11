import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Play, Info, TrendingUp, Star } from 'lucide-react'
import { useMovies } from '../App.jsx'
import MovieCard from '../components/movie/MovieCard.jsx'
import GradientText from '../components/ui/GradientText.jsx'

export default function HomePage() {
  const { movies } = useMovies()
  const navigate = useNavigate()
  const featured = movies[0]
  const [imgErr, setImgErr] = useState(false)

  return (
    <div className="page-enter">
      {/* ── HERO ─────────────────────────────────────── */}
      {featured && (
        <section className="relative min-h-[88vh] flex items-end overflow-hidden">
          {/* Background image */}
          {!imgErr && featured.posterUrl ? (
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${featured.posterUrl})` }}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a2e] to-[#0a0a0f]" />
          )}

          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-[#0a0a0f]/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-[#0a0a0f]/20" />

          {/* Noise texture overlay (Aceternity-style) */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'repeat',
            }}
          />

          {/* Content */}
          <div className="relative px-8 md:px-16 pb-16 max-w-2xl w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-accent/15 border border-accent/30
                              rounded-full px-4 py-1.5 text-xs font-semibold text-accent-light
                              uppercase tracking-wider mb-5">
                <TrendingUp size={12} />
                Featured Film
              </div>

              {/* Title */}
              <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-4">
                <GradientText>{featured.title}</GradientText>
              </h1>

              {/* Meta */}
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                {featured.rating && (
                  <div className="flex items-center gap-1.5 text-gold font-bold text-sm">
                    <Star size={14} fill="currentColor" />
                    {featured.rating}
                  </div>
                )}
                <span className="w-1 h-1 bg-white/30 rounded-full" />
                <span className="text-white/60 text-sm">{featured.releaseYear}</span>
                {featured.duration && (
                  <>
                    <span className="w-1 h-1 bg-white/30 rounded-full" />
                    <span className="text-white/60 text-sm">{featured.duration}</span>
                  </>
                )}
                <span className="genre-tag">{featured.genre}</span>
              </div>

              {/* Description */}
              <p className="text-white/65 text-base leading-relaxed mb-8 max-w-lg">
                {featured.description}
              </p>

              {/* Actions */}
              <div className="flex items-center gap-3 flex-wrap">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-play"
                  onClick={() => navigate(`/movies/${featured.id}`)}
                >
                  <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                    <Play size={10} fill="black" />
                  </div>
                  Watch Now
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-info-hero"
                  onClick={() => navigate(`/movies/${featured.id}`)}
                >
                  <Info size={16} />
                  More Info
                </motion.button>
              </div>
            </motion.div>
          </div>

          {/* Dummy img for error detection */}
          {!imgErr && featured.posterUrl && (
            <img src={featured.posterUrl} alt="" className="hidden" onError={() => setImgErr(true)} />
          )}
        </section>
      )}

      {/* ── MOVIE GRID SECTION ───────────────────────── */}
      <section className="px-8 md:px-16 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="section-title">All Movies</h2>
          <Link to="/movies" className="text-xs text-white/40 hover:text-accent-light transition-colors">
            Browse all →
          </Link>
        </div>

        {movies.length === 0 ? (
          <div className="text-center py-20 text-white/30">
            <p className="text-5xl mb-4">🎬</p>
            <p>No movies yet. Add some in the admin panel.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {movies.map((m, i) => <MovieCard key={m.id} movie={m} index={i} />)}
          </div>
        )}
      </section>
    </div>
  )
}
