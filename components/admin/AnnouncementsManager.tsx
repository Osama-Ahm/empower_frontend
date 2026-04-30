'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Bell, Plus, Edit3, Trash2, Send, Clock } from 'lucide-react'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { mockAnnouncements } from '@/lib/mock-data'
import { formatRelativeTime } from '@/lib/format'

export function AnnouncementsManager() {
  const [showForm, setShowForm] = useState(false)

  return (
    <div className="p-6 md:p-12">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Announcements</h1>
            <p className="text-slate-500">Broadcast messages to customers and internal teams</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800"
          >
            <Plus size={18} />
            New Announcement
          </button>
        </div>
      </motion.div>

      {/* Form */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-lg border border-slate-200 p-6 mb-8"
        >
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Create Announcement</h2>
          <textarea
            placeholder="Enter announcement text..."
            className="w-full p-3 border border-slate-200 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-slate-900"
            rows={4}
          />
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800">
              <Send size={18} />
              Send Now
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200"
            >
              Cancel
            </button>
          </div>
        </motion.div>
      )}

      {/* Announcements List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <div className="space-y-3">
          {mockAnnouncements.map(announcement => (
            <motion.div
              key={announcement.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white border border-slate-200 rounded-lg p-4 hover:border-slate-300 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <StatusBadge status={announcement.status} />
                    <p className="text-sm text-slate-500">{formatRelativeTime(announcement.publishDate)}</p>
                  </div>
                  <p className="text-lg font-semibold text-slate-900 mb-1">{announcement.title}</p>
                  <p className="text-slate-700 mb-2">{announcement.body}</p>
                  <p className="text-xs text-slate-400">Target: {announcement.target} | Created by {announcement.createdBy}</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-slate-100 rounded-lg">
                    <Edit3 size={18} className="text-slate-500" />
                  </button>
                  <button className="p-2 hover:bg-slate-100 rounded-lg">
                    <Trash2 size={18} className="text-slate-500" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
