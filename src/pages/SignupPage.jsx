import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { User, Mail, Lock, Eye, EyeOff, Film } from 'lucide-react'
import { useAuth, useToast } from '../App.jsx'

export default function SignupPage() {
  const { setUser } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const [form, setForm]         = useState({ name: '', email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading]   = useState(false)
  const [errors, setErrors]     = useState({})

  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = {}
    if (!form.name.trim())     errs.name     = 'Name is required'
    if (!form.email.trim())    errs.email    = 'Email is required'
    if (form.password.length < 6) errs.password = 'Minimum 6 characters'
    if (Object.keys(errs).length) { setErrors(errs); return }

    setLoading(true)
    await new Promise(r => setTimeout(r, 900))
    setUser({ email: form.email, name: form.name })
    showToast('Account created! Welcome to District 🎬')
    navigate('/')
  }

  const fields = [
    
    { key: 'email',    label: 'Email',     icon: Mail, type: 'email',    placeholder: 'you@example.com' },
    { key: 'password', label: 'Password',  icon: Lock, type: 'password', placeholder: '••••••••' },
  ]

  return (
    <div className="page-enter min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-8"
         style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(229,9,20,0.12) 0%, transparent 60%)' }}>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[420px]"
      >
        <div className="flex justify-center mb-8">
          
        </div>

        <div className="bg-white/[0.04] backdrop-blur-xl border border-white/10 rounded-3xl p-8"
             style={{ boxShadow: '0 30px 80px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)' }}>

          <div className="h-[1px] bg-gradient-to-r from-transparent via-accent/50 to-transparent -mx-8 mb-8 rounded" />

          <h1 className="text-2xl font-black mb-1">Join District</h1>
          <p className="text-white/50 text-sm mb-7">Create your account to start watching</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map(({ key, label, icon: Icon, type, placeholder }) => (
              <div key={key}>
                <label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-1.5">
                  {label}
                </label>
                <div className="relative">
                  <Icon size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
                  {key === 'password' ? (
                    <>
                      <input
                        type={showPass ? 'text' : 'password'}
                        className={`input-field pl-10 pr-10 ${errors[key] ? 'border-accent/60' : ''}`}
                        placeholder={placeholder}
                        value={form[key]}
                        onChange={set(key)}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass(v => !v)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white"
                      >
                        {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </>
                  ) : (
                    <input
                      type={type}
                      className={`input-field pl-10 ${errors[key] ? 'border-accent/60' : ''}`}
                      placeholder={placeholder}
                      value={form[key]}
                      onChange={set(key)}
                    />
                  )}
                </div>
                {errors[key] && <p className="text-xs text-accent-light mt-1">{errors[key]}</p>}
              </div>
            ))}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 text-sm flex items-center justify-center gap-2 mt-2"
            >
              {loading
                ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : 'Create Account'}
            </button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-white/8" />
            <span className="text-white/30 text-xs">or</span>
            <div className="flex-1 h-px bg-white/8" />
          </div>

          <p className="text-center text-sm text-white/50">
            Already have an account?{' '}
            <Link to="/login" className="text-accent-light hover:text-white transition-colors font-medium">
              Sign in →
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
