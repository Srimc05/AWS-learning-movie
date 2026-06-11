import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Play, ArrowLeft, Star, Calendar, User, Globe, Clock } from 'lucide-react'
import { useMovies } from '../App.jsx'

export default function MovieDetailPage() {
  const { id } = useParams()
  const { movies } = useMovies()
  const navigate = useNavigate()
  const movie = movies.find(m => m.id === id)
  const [imgErr, setImgErr] = useState(false)

  if (!movie) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-white/40">
        <p className="text-5xl mb-4">🎬</p>
        <p className="text-lg font-medium mb-6">Movie not found</p>
        <button onClick={() => navigate('/movies')} className="btn-ghost text-sm">
          ← Back to Movies
        </button>
      </div>
    )
  }

  return (
    <div className="page-enter">
      {/* ── Blurred backdrop hero ─── */}
      <div className="relative h-[55vh] overflow-hidden">
        {!imgErr && movie.posterUrl ? (
          <div
            className="absolute inset-0 bg-cover bg-center scale-110"
            style={{
              backgroundImage: `url(${movie.posterUrl})`,
              filter: 'blur(3px) brightness(0.35)',
            }}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a2e] to-[#0a0a0f]" />
        )}
        {/* Gradient to page background */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-[#0a0a0f]/40" />

        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-8 flex items-center gap-2 btn-ghost text-sm z-10"
        >
          <ArrowLeft size={15} />
          Back
        </button>
      </div>

      {/* ── Main content ─── */}
      <div className="relative px-8 md:px-16 pb-16">
        <div className="flex flex-col md:flex-row gap-8 md:gap-12"
             style={{ marginTop: '-120px' }}>

          {/* Poster */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 flex-shrink-0"
            style={{ width: '200px' }}
          >
            <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
                 style={{ boxShadow: '0 30px 60px rgba(0,0,0,0.6)' }}>
              {!imgErr && movie.posterUrl ? (
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  className="w-full"
                  onError={() => setImgErr(true)}
                />
              ) : (
                <div className="aspect-[2/3] bg-gradient-to-br from-[#1a1a2e] to-[#16213e]
                                flex items-center justify-center text-6xl">
                  🎬
                </div>
              )}
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex-1 pt-4 md:pt-[calc(120px+0.5rem)]"
          >
            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-3 leading-tight">
              {movie.title}
            </h1>

            {/* Meta badges */}
            <div className="flex items-center gap-3 flex-wrap mb-5">
              {movie.rating && (
                <div className="flex items-center gap-1.5 text-gold font-bold text-base">
                  <Star size={16} fill="currentColor" />
                  {movie.rating}
                </div>
              )}
              <span className="bg-white/8 border border-white/10 rounded-lg px-3 py-1 text-xs font-medium">
                {movie.releaseYear}
              </span>
              {movie.duration && (
                <span className="bg-white/8 border border-white/10 rounded-lg px-3 py-1 text-xs font-medium">
                  {movie.duration}
                </span>
              )}
              <span className="genre-tag">{movie.genre}</span>
            </div>

            {/* Description */}
            <p className="text-white/65 leading-relaxed text-base mb-8 max-w-2xl">
              {movie.description}
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
              {[
                { icon: User,     label: 'Director', value: movie.director },
                { icon: Calendar, label: 'Year',     value: movie.releaseYear },
                { icon: Clock,    label: 'Duration',  value: movie.duration || 'N/A' },
                { icon: Globe,    label: 'Language',  value: movie.language || 'English' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-card border border-white/5 rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                    <Icon size={12} />
                    <span className="uppercase tracking-wider font-semibold">{label}</span>
                  </div>
                  <p className="font-semibold text-sm text-white truncate">{value}</p>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 flex-wrap">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="btn-play"
              >
                <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center">
                  <Play size={10} fill="black" />
                </div>
                Watch Now
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="btn-info-hero"
                onClick={() => navigate('/movies')}
              >
                <ArrowLeft size={16} />
                Browse More
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Related / similar section placeholder */}
        <div className="mt-16">
          <h2 className="section-title mb-6">You Might Also Like</h2>
          <div className="flex items-center justify-center h-32 bg-card border border-white/5 rounded-2xl">
            <p className="text-white/30 text-sm">More movies coming soon</p>
          </div>
        </div>
      </div>
    </div>
  )
}
