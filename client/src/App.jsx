import { Routes, Route, Navigate } from 'react-router-dom'
import useAuth from '@/hooks/useAuth'
import Layout from '@/components/layout/Layout'
import HomePage from '@/pages/HomePage'

export default function App() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-50">
        <div className="w-6 h-6 border-2 border-surface-300 border-t-earth-500 rounded-full animate-spin" />
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-50">
        <div className="text-center">
          <h1 className="text-xl font-semibold text-earth-800 mb-2">Sign in required</h1>
          <p className="text-sm text-earth-400">Please sign in to continue.</p>
        </div>
      </div>
    )
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
      </Route>
    </Routes>
  )
}
