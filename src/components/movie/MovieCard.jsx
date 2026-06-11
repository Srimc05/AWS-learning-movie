import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star, Play } from 'lucide-react'
import SpotlightCard from '../ui/SpotlightCard.jsx'

export default function MovieCard({ movie, index = 0 }) {
  const navigate = useNavigate()
  const [imgError, setImgError] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
    >
      <SpotlightCard
        className="movie-card group"
        onClick={() => navigate(`/movies/${movie.id}`)}
      >
        {/* Poster */}
        <div className="relative overflow-hidden" style={{ aspectRatio: '2/3' }}>
          {!imgError && movie.posterUrl ? (
            <img
              src={movie.posterUrl}
              alt={movie.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#1a1a2e] to-[#16213e]
                            flex items-center justify-center text-5xl">
              🎬
            </div>
          )}

          {/* Hover overlay with play button */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent
                          opacity-0 group-hover:opacity-100 transition-opacity duration-300
                          flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-accent/90 flex items-center justify-center
                            transform scale-75 group-hover:scale-100 transition-transform duration-300">
              <Play size={18} fill="white" className="text-white ml-0.5" />
            </div>
          </div>

          {/* Rating badge */}
          {movie.rating && (
            <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/70 backdrop-blur-sm
                            rounded-lg px-2 py-1 text-xs font-semibold text-gold">
              <Star size={10} fill="currentColor" />
              {movie.rating}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-3">
          <h3 className="text-sm font-semibold text-white truncate mb-1.5">{movie.title}</h3>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="genre-tag">{movie.genre}</span>
            <span className="text-xs text-white/40">{movie.releaseYear}</span>
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  )
}
