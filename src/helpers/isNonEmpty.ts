export function isNonEmpty(s: unknown) {
  return typeof s === 'string' && s.trim() !== ''
}
