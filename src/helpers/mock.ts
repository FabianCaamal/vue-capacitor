export function mockData<T>(data: T, timeout = 4_500): Promise<T> {
  console.log(data)
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(data)
    }, timeout)
  })
}
