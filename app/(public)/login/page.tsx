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
    // Mock: always succeeds, redirects to admin
    setTimeout(() => router.push('/admin'), 1000)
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
            <label className="block text-sm font-medium text-text-secondary mb-2">Email</label>
            <input
              type="email"
              defaultValue="osama@techvera.global"
              className="w-full px-4 py-2.5 rounded-lg bg-bg-surface border border-border-subtle text-text-primary focus:outline-none focus:border-accent-primary text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                defaultValue="••••••••"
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
          <p className="text-center text-sm text-text-secondary">
            No account? <Link href="/signup" className="text-accent-primary hover:underline">Start free trial</Link>
          </p>
        </form>
      </div>
    </div>
  )
}
