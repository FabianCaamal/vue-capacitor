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

// Registro: Validacion de CURP y Folio de Contrato
export interface RegisterValidatePayload {
  folioContrato: string
  curp: string
}
export interface RegisterValidateResponse {
  idVerificacion: string
  expiresIn: number
}

// Registro: Verificación de código enviado al usuario
export interface RegisterVerifyPayload {
  idVerificacion: string
  codigo: string
}
export interface RegisterVerifyResponse {
  registroToken: string
  expiresIn: number
}

// Registro: Creación de usuario con token de registro
export interface RegisterPayload {
  registroToken: string
  username: string
  password: string
}
export interface RegisterResponse {
  accessToken: string
  refreshToken: string
  tokenType: string
  expiresIn: number
}
