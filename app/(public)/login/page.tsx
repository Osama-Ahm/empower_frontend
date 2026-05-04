'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => router.push('/app'), 1000)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-white mb-2">Welcome back</h1>
          <p className="text-text-secondary">Sign in to your Empower AI 365 account</p>
        </div>
        <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              className="w-full px-4 py-2.5 rounded-lg bg-bg-surface border border-border-subtle text-text-primary focus:outline-none focus:border-accent-primary text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                className="w-full px-4 py-2.5 pr-10 rounded-lg bg-bg-surface border border-border-subtle text-text-primary focus:outline-none focus:border-accent-primary text-sm"
                required
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted">
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-text-secondary cursor-pointer">
              <input type="checkbox" className="rounded" /> Remember me
            </label>
            <a href="#" className="text-sm text-accent-primary hover:underline">Forgot password?</a>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full font-bold text-sm text-white bg-[linear-gradient(135deg,#5B5FEF_0%,#00D9A5_100%)] hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            {loading ? 'Signing in…' : 'Sign In'}
          </button>

          <div className="relative flex items-center gap-3 py-1">
            <div className="flex-1 h-px bg-border-subtle" />
            <span className="text-xs text-text-muted">Quick Access</span>
            <div className="flex-1 h-px bg-border-subtle" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => router.push('/app')}
              className="py-2.5 rounded-lg border border-border-subtle text-sm font-semibold text-text-secondary hover:border-accent-primary hover:text-white hover:bg-accent-primary/10 transition-all"
            >
              User
            </button>
            <button
              type="button"
              onClick={() => router.push('/admin')}
              className="py-2.5 rounded-lg border border-border-subtle text-sm font-semibold text-text-secondary hover:border-accent-secondary hover:text-white hover:bg-accent-secondary/10 transition-all"
            >
              Admin
            </button>
          </div>

          <p className="text-center text-sm text-text-secondary">
            No account? <Link href="/signup" className="text-accent-primary hover:underline">Start free trial</Link>
          </p>
        </form>
      </div>
    </div>
  )
}
