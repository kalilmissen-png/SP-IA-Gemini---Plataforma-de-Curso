import React, { createContext, useState, useContext, useEffect } from 'react'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    const storedToken = localStorage.getItem('token')
    const storedUser = localStorage.getItem('user')
    const storedTheme = localStorage.getItem('theme') || 'dark'

    setTheme(storedTheme)
    document.documentElement.setAttribute('data-theme', storedTheme)

    if (storedToken && storedUser) {
      setToken(storedToken)
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = (email, password) => {
    // Mock login
    const mockUser = {
      id: '1',
      name: 'Kalil',
      email: email,
      avatar: null,
      xp: 240,
      level: 'Aprendiz',
      completedLessons: ['intro-1', 'intro-2', 'mod1-1', 'mod1-2'],
      lastLesson: { id: 'mod1-3', title: '1.3 O Framework C.T.F.R.', time: '4:32' },
      memberSince: 'Janeiro 2026',
      capstoneStatus: 'Não iniciado',
      title: 'Empreendedor',
      bio: 'Aprendendo IA com o Gemini',
      location: 'São Paulo, Brasil',
      linkedIn: '',
      theme: theme
    }

    const mockToken = 'mock-jwt-token-' + Math.random().toString(36)

    setToken(mockToken)
    setUser(mockUser)
    localStorage.setItem('token', mockToken)
    localStorage.setItem('user', JSON.stringify(mockUser))

    return true
  }

  const logout = () => {
    setToken(null)
    setUser(null)
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
  }

  const updateUser = (updates) => {
    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)
    localStorage.setItem('user', JSON.stringify(updatedUser))
  }

  const value = {
    user,
    token,
    loading,
    theme,
    login,
    logout,
    toggleTheme,
    updateUser,
    isAuthenticated: !!token
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
