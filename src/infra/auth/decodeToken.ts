import { jwtDecode } from 'jwt-decode'

type DecodedToken = {
  sub: string
  exp: number
  iat: number
}

export function decodeToken(token: string): DecodedToken | null {
  try {
    const decoded = jwtDecode<DecodedToken>(token)
    const now = Math.floor(Date.now() / 1000)
    if (decoded.exp && decoded.exp < now) {
      console.warn('[AUTH] Token expirado')
      return null
    }
    return decoded
  } catch (error) {
    console.error('Erro ao decodificar token:', error)
    return null
  }
}
