'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { User } from '@supabase/supabase-js'

export default function Home() {
  const [, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const checkUser = async () => {
      try {
        const supabase = createClient()
        const { data: { user } } = await supabase.auth.getUser()
        setUser(user)
        if (user) {
          router.push('/dashboard')
        }
      } catch (error) {
        console.error('Error checking user:', error)
      } finally {
        setLoading(false)
      }
    }

    checkUser()
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl text-center">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-12 border border-white/20">
          <div className="mb-8">
            <h1 className="text-6xl font-bold text-gray-800 mb-4">StudyNest</h1>
            <p className="text-xl text-gray-600 mb-8">
              Your peaceful study sanctuary awaits. Schedule quiet time blocks and focus on what matters.
            </p>
          </div>

          <div className="space-y-4">
            <a
              href="/login"
              className="block w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-4 px-8 rounded-2xl font-semibold text-lg hover:from-blue-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Sign In
            </a>
            <a
              href="/signup"
              className="block w-full bg-white/50 text-gray-700 py-4 px-8 rounded-2xl font-semibold text-lg hover:bg-white/70 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 border border-gray-200"
            >
              Create Account
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-4">
              <div className="text-4xl mb-2">📚</div>
              <h3 className="font-semibold text-gray-800 mb-1">Schedule Study Time</h3>
              <p className="text-sm text-gray-600">Create quiet blocks for focused learning</p>
            </div>
            <div className="p-4">
              <div className="text-4xl mb-2">🔔</div>
              <h3 className="font-semibold text-gray-800 mb-1">Get Reminders</h3>
              <p className="text-sm text-gray-600">Email notifications before your sessions</p>
            </div>
            <div className="p-4">
              <div className="text-4xl mb-2">🎯</div>
              <h3 className="font-semibold text-gray-800 mb-1">Stay Focused</h3>
              <p className="text-sm text-gray-600">No overlapping sessions, pure concentration</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
