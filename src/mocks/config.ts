export const isMockActive = import.meta.env.VITE_USE_MOCKS === 'true'

export function shouldFailMock(operation: string): boolean {
  return isMockActive && import.meta.env.VITE_MOCK_ERROR === operation
}
