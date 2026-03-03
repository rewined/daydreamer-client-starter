import { create } from 'zustand'
import { supabase } from '@/lib/supabase'

const useAuth = create((set) => ({
  user: null,
  loading: true,

  initialize: async () => {
    // Check for hub token in URL params
    const params = new URLSearchParams(window.location.search)
    const hubToken = params.get('hub_token')
    const hubRefresh = params.get('hub_refresh')

    if (hubToken && hubRefresh) {
      await supabase.auth.setSession({
        access_token: hubToken,
        refresh_token: hubRefresh,
      })
      // Clean URL
      window.history.replaceState({}, '', window.location.pathname)
    }

    const { data: { session } } = await supabase.auth.getSession()
    set({ user: session?.user || null, loading: false })

    supabase.auth.onAuthStateChange((_event, session) => {
      set({ user: session?.user || null })
    })
  },

  signOut: async () => {
    await supabase.auth.signOut()
    set({ user: null })
  },
}))

// Auto-initialize
useAuth.getState().initialize()

export default useAuth
