/**
 * API de autenticação (login usuário/integrador, verificar token).
 * Usa $api injetado pelo plugin; chamar de dentro de setup ou composable.
 */
import type { UserData } from '~/utils/auth'

export interface LoginResponse {
  token: string
  userData?: UserData
  userAbilityRules?: unknown
}

export async function loginUsuario(
  email: string,
  senha: string
): Promise<LoginResponse> {
  const { $api } = useNuxtApp()
  const data = await $api<LoginResponse>('/login', {
    method: 'POST',
    body: { email, password: senha },
  })
  return data
}

export async function loginIntegrador(
  email: string,
  senha: string
): Promise<LoginResponse> {
  const { $api } = useNuxtApp()
  const data = await $api<LoginResponse>('/loginIntegrador', {
    method: 'POST',
    body: { email, password: senha },
  })
  return data
}

export async function verificarToken(): Promise<unknown> {
  const { $api } = useNuxtApp()
  return $api('/verificar', { method: 'POST' })
}
