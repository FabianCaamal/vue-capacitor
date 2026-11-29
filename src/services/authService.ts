import { mockData } from '@/helpers/mock'
import type { AuthResponse } from '@/models/AuthResponse'

export const authService = {
  login(username: string, password: string) {
    console.log({ username, password })
    return mockData<AuthResponse>(
      {
        username,
        lastLogin: new Date().toISOString(),
        token: crypto?.randomUUID?.() ?? 'XXXXXXXXX-XXXX-XXXX',
      },
      600,
    )
  },
}
