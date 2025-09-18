'use client'

import { useState } from 'react'
import { QuietBlock } from '@/types/quiet-block'

interface QuietBlockListProps {
  blocks: QuietBlock[]
  onBlockDeleted: () => void
}

export default function QuietBlockList({ blocks, onBlockDeleted }: QuietBlockListProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const handleDelete = async (id: string) => {
    setDeletingId(id)
    try {
      const response = await fetch(`/api/quiet-blocks/${id}`, {
        method: 'DELETE',
      })

      const data = await response.json()

      if (data.success) {
        onBlockDeleted()
      } else {
        alert(data.error || 'Failed to delete block')
      }
    } catch (err) {
      alert('Failed to delete block')
    } finally {
      setDeletingId(null)
    }
  }

  const formatDateTime = (date: Date | string) => {
    const d = new Date(date)
    return d.toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const getStatusColor = (block: QuietBlock) => {
    const now = new Date()
    const start = new Date(block.start_time)
    const end = new Date(block.end_time)

    if (now < start) {
      return 'bg-blue-50 border-blue-200 text-blue-800'
    } else if (now >= start && now <= end) {
      return 'bg-green-50 border-green-200 text-green-800'
    } else {
      return 'bg-gray-50 border-gray-200 text-gray-600'
    }
  }

  const getStatusText = (block: QuietBlock) => {
    const now = new Date()
    const start = new Date(block.start_time)
    const end = new Date(block.end_time)

    if (now < start) {
      return 'Upcoming'
    } else if (now >= start && now <= end) {
      return 'Active'
    } else {
      return 'Completed'
    }
  }

  if (blocks.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">📚</div>
        <h3 className="text-xl font-semibold text-gray-600 mb-2">No quiet blocks yet</h3>
        <p className="text-gray-500">Create your first quiet study session to get started!</p>
      </div>
    )
  }

  return (
    <div className="space-y-4 max-h-96 overflow-y-auto">
      {blocks.map((block) => (
        <div
          key={block._id}
          className={`p-4 rounded-2xl border-2 transition-all duration-200 hover:shadow-md ${getStatusColor(block)}`}
        >
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm font-medium px-2 py-1 rounded-full bg-white/50">
                  {getStatusText(block)}
                </span>
                {block.notified && (
                  <span className="text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-800">
                    Notified
                  </span>
                )}
              </div>
              <div className="space-y-1">
                <p className="font-semibold">
                  📅 {formatDateTime(block.start_time)}
                </p>
                <p className="text-sm opacity-75">
                  ⏰ Until {formatDateTime(block.end_time)}
                </p>
              </div>
            </div>
            <button
              onClick={() => handleDelete(block._id!)}
              disabled={deletingId === block._id}
              className="ml-4 p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-xl transition-all duration-200 disabled:opacity-50"
              title="Delete block"
            >
              {deletingId === block._id ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-500"></div>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
