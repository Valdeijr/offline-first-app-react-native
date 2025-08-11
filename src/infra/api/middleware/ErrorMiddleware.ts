// src/infrastructure/api/middleware/ErrorMiddleware.ts

import { router } from 'expo-router'
import { ApiError, NetworkError } from '../errors/ApiErrors'

// biome-ignore lint/complexity/noStaticOnlyClass: <explanation>
export class ErrorMiddleware {
  static handle(error: unknown): void {
    if (error instanceof ApiError) {
      console.error(`[API Error] ${error.status}: ${error.message}`)

      switch (error.status) {
        case 400:
          console.warn('Erro de validação. Verifique os dados enviados.')
          break
        case 401:
        case 403:
          alert('Sessão expirada. Redirecionando para login...')
          router.replace('/')
          break
        case 404:
          alert('Recurso não encontrado.')
          break
        case 500:
          alert('Erro interno no servidor. Tente mais tarde.')
          break
        default:
          alert('Erro desconhecido. Tente novamente.')
      }
    } else if (error instanceof NetworkError) {
      console.error('[Network Error]', error.message)
      console.warn('Sem internet ou sem acesso a api.')
    } else {
      console.error('[Unknown Error]', error)
      alert('Erro inesperado. Tente novamente.')
    }
  }
}
