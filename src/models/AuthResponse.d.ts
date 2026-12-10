export interface LoginPayload {
  username: string
  password: string
}
export interface AuthResponse {
  accessToken: string
  refreshToken: string
  tokenType: string
  expiresIn: number
}

export interface RegisterValidatePayload {
  folioContrato: string
  fechaNacimiento: string
}
export interface RegisterValidateResponse {
  idVerification: string
  expiresIn: number
}

export interface RegisterVerifyPayload {
  idVerification: string
  codigo: string
}
export interface RegisterVerifyResponse {
  registroToken: string
  expiresIn: number
}
