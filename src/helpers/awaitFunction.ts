export function awaitFunction(time = 2_500): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, time))
}
