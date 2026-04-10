import { createContext, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { apiPost } from '../../shared/api/client'
import type { LoginResponse, UserRole } from '../../shared/api/types'

type LoginPayload = {
  email: string
  password: string
}

type AuthContextValue = {
  token: string | null
  role: UserRole | null
  userEmail: string | null
  isAuthenticated: boolean
  login: (payload: LoginPayload) => Promise<void>
  logout: () => void
}

const TOKEN_KEY = 'backoffice_token'

function decodeRoleFromToken(token: string): UserRole | null {
  try {
    const [, payload] = token.split('.')
    if (!payload) {
      return null
    }
    const decoded = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/'))) as {
      role?: UserRole
      roles?: UserRole[]
    }
    if (decoded.role) {
      return decoded.role
    }
    if (decoded.roles && decoded.roles.length > 0) {
      return decoded.roles[0]
    }
    return null
  } catch {
    return null
  }
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_KEY))
  const [userEmail, setUserEmail] = useState<string | null>(() =>
    localStorage.getItem('backoffice_user_email'),
  )
  const [role, setRole] = useState<UserRole | null>(() => {
    const savedToken = localStorage.getItem(TOKEN_KEY)
    return savedToken ? decodeRoleFromToken(savedToken) : null
  })

  const login = async (payload: LoginPayload) => {
    const response = await apiPost<LoginResponse, LoginPayload>('/auth/login', payload)
    const nextToken = response.data.accessToken
    localStorage.setItem(TOKEN_KEY, nextToken)
    localStorage.setItem('backoffice_user_email', response.data.user.email)
    setToken(nextToken)
    setUserEmail(response.data.user.email)
    setRole(response.data.user.role ?? decodeRoleFromToken(nextToken))
  }

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem('backoffice_user_email')
    setToken(null)
    setUserEmail(null)
    setRole(null)
  }

  const value = useMemo(
    () => ({
      token,
      role,
      userEmail,
      isAuthenticated: Boolean(token),
      login,
      logout,
    }),
    [token, role, userEmail],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return context
}
