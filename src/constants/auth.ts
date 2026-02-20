/**
 * Constantes de autenticação (comportamento alinhado ao legado).
 */

export const AUTH_COOKIE_ACCESS_TOKEN = 'accessToken'
export const AUTH_COOKIE_USER_DATA = 'userData'
export const AUTH_COOKIE_USER_ABILITY_RULES = 'userAbilityRules'

export const INVALID_CREDENTIALS_ERROR: { email: string[] } = {
  email: ['Senha e/ou email inválidos'],
}

export const DEFAULT_REDIRECT_PATH = '/'

export const LOGIN_PATH = '/login'

/** Role admin → página inicial (lista de lojas); client → access-control */
export const ROLE_ADMIN = 'admin'
export const ROLE_CLIENT = 'client'
export const DEFAULT_USER_ROLE = ROLE_ADMIN

/** Path da página inicial (lista de lojas) e de access-control */
export const PATH_HOME = '/'
export const PATH_ACCESS_CONTROL = '/access-control'
