/**
 * 더미 인증 컨텍스트.
 * - PART 1 에서는 로컬 상태 + localStorage 로 로그인 흉내만 냄.
 * - 실제 OAuth / 세션 / JWT / 보호 라우트는 PART 2(백엔드) 에서 교체 예정.
 */
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { UserProfile } from '../types'
import { dummyProfile } from '../data/dummy'

interface AuthState {
  user: UserProfile | null
  isAuthed: boolean
  login: (email: string) => void
  loginWithProvider: (provider: 'google' | 'kakao') => void
  signup: (name: string, email: string) => void
  logout: () => void
  updateProfile: (patch: Partial<UserProfile>) => void
}

const AuthContext = createContext<AuthState | null>(null)
const STORAGE_KEY = 'ymemo.auth.user'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as UserProfile) : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    else localStorage.removeItem(STORAGE_KEY)
  }, [user])

  const value = useMemo<AuthState>(
    () => ({
      user,
      isAuthed: !!user,
      login: (email) => setUser({ ...dummyProfile, email, name: email.split('@')[0] || dummyProfile.name }),
      loginWithProvider: (provider) =>
        setUser({ ...dummyProfile, name: provider === 'google' ? 'Google 사용자' : '카카오 사용자' }),
      signup: (name, email) => setUser({ ...dummyProfile, name, email }),
      logout: () => setUser(null),
      updateProfile: (patch) => setUser((u) => (u ? { ...u, ...patch } : u)),
    }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>')
  return ctx
}
