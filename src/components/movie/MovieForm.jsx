import React, { useState } from 'react'

const GENRES = ['Action', 'Comedy', 'Drama', 'Horror', 'Sci-Fi', 'Thriller', 'Romance', 'Animation', 'Documentary']

export default function MovieForm({ initial = {}, onSubmit, submitLabel = 'Save Movie' }) {
  const [form, setForm] = useState({
    title:       initial.title       || '',
    director:    initial.director    || '',
    genre:       initial.genre       || 'Sci-Fi',
    releaseYear: initial.releaseYear || new Date().getFullYear(),
    posterUrl:   initial.posterUrl   || '',
    description: initial.description || '',
    duration:    initial.duration    || '',
    language:    initial.language    || 'English',
  })
  const [errors, setErrors] = useState({})

  const set = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }))

  const validate = () => {
    const errs = {}
    if (!form.title.trim())    errs.title    = 'Title is required'
    if (!form.director.trim()) errs.director = 'Director is required'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    onSubmit({ ...form, releaseYear: Number(form.releaseYear) })
  }

  const Field = ({ label, id, children, error }) => (
    <div className="mb-4">
      <label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-1.5">
        {label}
      </label>
      {children}
      {error && <p className="text-xs text-accent-light mt-1">{error}</p>}
    </div>
  )

  return (
    <form onSubmit={handleSubmit} className="space-y-0">
      <div className="grid grid-cols-2 gap-3">
        <Field label="Title" error={errors.title}>
          <input className="input-field col-span-2" value={form.title} onChange={set('title')} placeholder="e.g. Inception" />
        </Field>
        <Field label="Director" error={errors.director}>
          <input className="input-field" value={form.director} onChange={set('director')} placeholder="e.g. Christopher Nolan" />
        </Field>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Genre">
          <select className="input-field" value={form.genre} onChange={set('genre')}>
            {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
        </Field>
        <Field label="Release Year">
          <input className="input-field" type="number" value={form.releaseYear} onChange={set('releaseYear')} min="1900" max="2030" />
        </Field>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Duration">
          <input className="input-field" value={form.duration} onChange={set('duration')} placeholder="e.g. 2h 28m" />
        </Field>
        <Field label="Language">
          <input className="input-field" value={form.language} onChange={set('language')} placeholder="e.g. English" />
        </Field>
      </div>

      <Field label="Poster URL">
        <input className="input-field" value={form.posterUrl} onChange={set('posterUrl')} placeholder="https://..." />
      </Field>

      <Field label="Description">
        <textarea
          className="input-field resize-none"
          rows={3}
          value={form.description}
          onChange={set('description')}
          placeholder="Short synopsis..."
        />
      </Field>

      {/* Preview */}
      {form.posterUrl && (
        <div className="flex items-start gap-3 p-3 bg-white/4 border border-white/8 rounded-xl mb-4">
          <img
            src={form.posterUrl}
            alt="Preview"
            className="w-12 h-16 object-cover rounded-lg"
            onError={(e) => e.target.style.display = 'none'}
          />
          <div>
            <p className="text-xs font-semibold text-white/80">{form.title || 'Movie title'}</p>
            <p className="text-xs text-white/40">{form.director || 'Director'} · {form.releaseYear}</p>
          </div>
        </div>
      )}

      <button type="submit" className="btn-primary w-full py-3 text-sm mt-2">
        {submitLabel}
      </button>
    </form>
  )
}
