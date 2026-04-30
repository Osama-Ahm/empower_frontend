'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function SignupPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => router.push('/app'), 1200)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-white mb-2">Start your free trial</h1>
          <p className="text-text-secondary">No credit card required · Setup in 5 minutes</p>
        </div>
        <form onSubmit={handleSubmit} className="glass-card p-8 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">First name</label>
              <input type="text" className="w-full px-4 py-2.5 rounded-lg bg-bg-surface border border-border-subtle text-text-primary focus:outline-none focus:border-accent-primary text-sm" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">Last name</label>
              <input type="text" className="w-full px-4 py-2.5 rounded-lg bg-bg-surface border border-border-subtle text-text-primary focus:outline-none focus:border-accent-primary text-sm" required />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Work email</label>
            <input type="email" className="w-full px-4 py-2.5 rounded-lg bg-bg-surface border border-border-subtle text-text-primary focus:outline-none focus:border-accent-primary text-sm" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Company name</label>
            <input type="text" className="w-full px-4 py-2.5 rounded-lg bg-bg-surface border border-border-subtle text-text-primary focus:outline-none focus:border-accent-primary text-sm" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Password</label>
            <input type="password" className="w-full px-4 py-2.5 rounded-lg bg-bg-surface border border-border-subtle text-text-primary focus:outline-none focus:border-accent-primary text-sm" required />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full font-bold text-sm text-white bg-[linear-gradient(135deg,#5B5FEF_0%,#00D9A5_100%)] hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            {loading ? 'Creating account…' : 'Create Free Account'}
          </button>
          <p className="text-center text-xs text-text-muted">
            By signing up you agree to our <a href="#" className="text-accent-primary hover:underline">Terms</a> and <a href="#" className="text-accent-primary hover:underline">Privacy Policy</a>.
          </p>
          <p className="text-center text-sm text-text-secondary">
            Already have an account? <Link href="/login" className="text-accent-primary hover:underline">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  )
}
