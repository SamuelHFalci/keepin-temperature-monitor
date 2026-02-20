/**
 * Utilitários para chamadas API (ex.: extrair status de erro $fetch/ofetch).
 */
export interface FetchErrorLike {
  response?: { status?: number }
  status?: number
}

/**
 * Extrai o status HTTP de um erro lançado por $fetch/ofetch.
 */
export function getResponseStatus(err: unknown): number | undefined {
  const e = err as FetchErrorLike
  return e?.response?.status ?? e?.status
}
