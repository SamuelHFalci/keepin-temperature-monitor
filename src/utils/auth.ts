/**
 * Utilitários de autenticação compartilhados (middleware, plugin, layout, composable).
 */

export interface UserData {
  role?: string
}

/**
 * Parseia o valor do cookie userData (pode vir stringificado ou URL-encoded).
 */
export function parseUserData(value: unknown): UserData | null {
  if (value == null) return null
  if (typeof value === 'object' && value !== null && 'role' in value) {
    return value as UserData
  }
  if (typeof value !== 'string') return null
  try {
    const decoded = value.includes('%') ? decodeURIComponent(value) : value
    return JSON.parse(decoded) as UserData
  } catch {
    return null
  }
}

export interface AuthState {
  isLoggedIn: boolean
  user: UserData | null
}

/**
 * Calcula estado de auth a partir dos valores brutos dos cookies (para uso em middleware/plugin).
 */
export function getAuthFromCookies(
  accessToken: string | null | undefined,
  userData: unknown
): AuthState {
  const hasValidToken = typeof accessToken === 'string' && accessToken.trim().length > 0
  const hasUserData = userData != null && userData !== ''
  const user = parseUserData(userData)
  return {
    isLoggedIn: hasValidToken && hasUserData,
    user,
  }
}
