import { useState, useEffect } from 'react'

interface User {
  name: string
  email: string
}

const STORAGE_KEY = 'birthday_user'
const PASSWORD = 'MiPreciosa' // Contraseña simple — cambia antes del deploy

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        setUser(JSON.parse(stored))
      } catch {
        localStorage.removeItem(STORAGE_KEY)
      }
    }
    setLoading(false)
  }, [])

  const login = (name: string, email: string, password: string): boolean => {
    if (password !== PASSWORD) return false
    const userData: User = { name, email }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData))
    setUser(userData)
    return true
  }

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }

  return { user, loading, login, logout }
}
