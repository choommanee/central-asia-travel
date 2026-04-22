import { createContext, useContext, useState, useEffect } from 'react'
import api from '../api/client'

const AuthContext = createContext(null)

function decodeToken(token) {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]))
    return { id: payload.sub, role: payload.role, email: payload.email, name: payload.name }
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('access_token')
    if (token) {
      const decoded = decodeToken(token)
      if (decoded) {
        // Fetch full user info to get role
        api.get('/auth/me').then(r => {
          setUser({ ...r.data, token })
        }).catch(() => {
          // JWT decode fallback
          setUser({ ...decoded, token })
        })
      } else {
        localStorage.clear()
      }
    }
    setLoading(false)
  }, [])

  const login = async (tokens) => {
    localStorage.setItem('access_token', tokens.access_token)
    localStorage.setItem('refresh_token', tokens.refresh_token)
    try {
      // Fetch full user from /me to get role
      const { data } = await api.get('/auth/me')
      setUser({ ...data, token: tokens.access_token })
    } catch {
      const decoded = decodeToken(tokens.access_token)
      setUser({ ...decoded, token: tokens.access_token })
    }
  }

  const logout = () => {
    localStorage.clear()
    setUser(null)
  }

  const isAdmin = user?.role === 'admin'

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, isAdmin }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)

