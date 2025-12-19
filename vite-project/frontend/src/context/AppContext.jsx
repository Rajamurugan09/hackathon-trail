import React, { createContext, useContext, useState } from 'react'
import { authService } from '../services/auth.service'

const AppContext = createContext()

export const AppProvider = ({ children }) => {
  // Initialize state from localStorage if available
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user')
    return saved ? JSON.parse(saved) : null
  })

  // Derive auth state from user existence
  const [isAuthenticated, setIsAuthenticated] = useState(!!user)
  const [currentSessionId, setCurrentSessionId] = useState(null)

  const login = async (email, password) => {
    const result = await authService.signIn(email, password)

    if (result.success) {
      setUser(result.user)
      setIsAuthenticated(true)
      localStorage.setItem('user', JSON.stringify(result.user))
      return { success: true }
    }
    return { success: false, message: result.message }
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    setCurrentSessionId(null)
    localStorage.removeItem('user')
  }

  return (
    <AppContext.Provider value={{ isAuthenticated, user, login, logout, currentSessionId, setCurrentSessionId }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}
