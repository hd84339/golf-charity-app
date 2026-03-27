import { createContext, useContext, useState, useEffect } from 'react'
import { authService } from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null)
  const [loading, setLoading] = useState(true)

  // Restore session on mount
  useEffect(() => {
    const stored = localStorage.getItem('golfgives_user')
    if (stored) setUser(JSON.parse(stored))
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    const data = await authService.login(email, password)
    setUser(data.user)
    localStorage.setItem('golfgives_user', JSON.stringify(data.user))
    return data
  }

  const register = async (payload) => {
    const data = await authService.register(payload)
    setUser(data.user)
    localStorage.setItem('golfgives_user', JSON.stringify(data.user))
    return data
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('golfgives_user')
    localStorage.removeItem('golfgives_token')
  }

  const refreshUser = async () => {
    try {
      const data = await authService.getMe()
      setUser(data.user)
      localStorage.setItem('golfgives_user', JSON.stringify(data.user))
    } catch {
      logout()
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
