import { awaitFunction } from './awaitFunction'
import { shouldFailMock } from '@/mocks/config'

export async function mockData<T>(data: T, operation: string, timeout = 2_500): Promise<T> {
  await awaitFunction(timeout)
  if (shouldFailMock(operation)) throw new Error(`Error simulado: ${operation}`)
  return data
}
