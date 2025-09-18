'use client'

import { useState, useEffect } from 'react'
import { User } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { QuietBlock } from '@/types/quiet-block'
import QuietBlockForm from './quiet-block-form'
import QuietBlockList from './quiet-block-list'

interface DashboardContentProps {
  user: User
}

export default function DashboardContent({ user }: DashboardContentProps) {
  const [blocks, setBlocks] = useState<QuietBlock[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const router = useRouter()
  const supabase = createClient()

  const fetchBlocks = async () => {
    try {
      const response = await fetch('/api/quiet-blocks')
      const data = await response.json()
      
      if (data.success) {
        setBlocks(data.data)
      } else {
        setError(data.error || 'Failed to fetch blocks')
      }
    } catch (err) {
      setError('Failed to fetch quiet blocks')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBlocks()
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  const handleBlockCreated = () => {
    fetchBlocks()
  }

  const handleBlockDeleted = () => {
    fetchBlocks()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-white/20 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">StudyNest</h1>
              <p className="text-gray-600 mt-1">Welcome back, {user.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-gradient-to-r from-red-500 to-pink-600 text-white px-6 py-2 rounded-2xl font-semibold hover:from-red-600 hover:to-pink-700 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Create New Block Form */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-white/20">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Schedule Quiet Time</h2>
            <QuietBlockForm onBlockCreated={handleBlockCreated} />
          </div>

          {/* Blocks List */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-white/20">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Quiet Blocks</h2>
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
              </div>
            ) : error ? (
              <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
                <p className="text-red-600">{error}</p>
              </div>
            ) : (
              <QuietBlockList 
                blocks={blocks} 
                onBlockDeleted={handleBlockDeleted}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
