const logoCache = new Map<string, 'clearbit' | 'simpleicons' | 'fallback'>()

export function getClearbitUrl(domain: string): string {
  return `https://logo.clearbit.com/${domain}`
}

export function getSimpleiconsUrl(slug: string): string {
  return `https://cdn.simpleicons.org/${slug}`
}

export function getCachedState(id: string): 'clearbit' | 'simpleicons' | 'fallback' | undefined {
  return logoCache.get(id)
}

export function setCachedState(id: string, state: 'clearbit' | 'simpleicons' | 'fallback'): void {
  logoCache.set(id, state)
}
