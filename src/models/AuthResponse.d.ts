export interface LoginPayload {
  username: string
  password: string
  captcha: string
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
  captcha: string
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
  username: string
  password: string
  registroToken: string
  captcha: string
}
export interface RegisterResponse {
  accessToken: string
  refreshToken: string
  tokenType: string
  expiresIn: number
}

// Password reset related payloads and responses
export interface PasswordForgetPayload {
  email: string
}
export interface PasswordForgetResponse {
  expiresIn: number
  idRecuperacion: string
}

export interface PasswordVerifyPayload {
  idRecuperacion: string
  codigo: string
}
export interface PasswordVerifyResponse {
  expiresIn: number
  recoveryToken: string
}

export interface PasswordResetPayload {
  recoveryToken: string
  newPassword: string
}
