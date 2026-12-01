import { awaitFunction } from './awaitFunction'

export async function mockData<T>(data: T, timeout = 2_500): Promise<T> {
  console.log(data)
  await awaitFunction(timeout)
  return data
}
