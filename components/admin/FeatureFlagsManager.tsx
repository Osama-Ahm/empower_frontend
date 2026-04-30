'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Flag, Plus } from 'lucide-react'
import { mockFeatureFlags } from '@/lib/mock-data'

export function FeatureFlagsManager() {
  const [flags, setFlags] = useState(mockFeatureFlags)

  const toggleFlag = (id: string) => {
    setFlags(flags.map(f =>
      f.id === id ? { ...f, status: !f.status } : f
    ))
  }

  return (
    <div className="p-6 md:p-12">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Feature Flags</h1>
            <p className="text-slate-500">Control feature rollouts and experiments</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800">
            <Plus size={18} />
            New Flag
          </button>
        </div>
      </motion.div>

      {/* Flags List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <div className="space-y-3">
          {flags.map(flag => (
            <motion.div
              key={flag.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white border border-slate-200 rounded-lg p-4 hover:border-slate-300 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900">{flag.name}</h3>
                  <p className="text-sm text-slate-500 mt-1">{flag.description}</p>
                  <div className="flex gap-2 mt-2">
                    <span className="inline-block px-2 py-1 text-xs bg-slate-100 text-slate-700 rounded">
                      Target: {flag.target}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => toggleFlag(flag.id)}
                  className={`relative inline-block w-12 h-7 rounded-full transition-colors ${
                    flag.status ? 'bg-green-500' : 'bg-slate-300'
                  }`}
                >
                  <div
                    className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${
                      flag.status ? 'translate-x-5' : ''
                    }`}
                  />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
