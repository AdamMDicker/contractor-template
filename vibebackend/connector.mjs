// VibeBackend installer client v1
export function createVibeClient(config, fetcher = globalThis.fetch) {
  const base = config.apiUrl.replace(/\/$/, '') + '/sites/' + encodeURIComponent(config.siteId)
  async function request(endpoint) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 4500)
    try {
      const res = await fetcher(base + endpoint, {
        headers: { Authorization: 'Bearer ' + config.publicReadToken, Accept: 'application/json' },
        signal: controller.signal, redirect: 'error', cache: 'no-store',
      })
      if (res.status === 404) return null
      if (!res.ok) throw new Error('CMS HTTP ' + res.status)
      return await res.json()
    } finally { clearTimeout(timer) }
  }
  function isPage(value, slug) {
    return value && value.slug === slug && typeof value.title === 'string' && typeof value.body === 'string'
  }
  return {
    async getPage(slug, fallback = null) {
      if (typeof slug !== 'string' || !/^[a-z0-9-]+$/.test(slug)) return fallback
      try {
        const data = await request('/pages/' + encodeURIComponent(slug))
        return isPage(data, slug) ? data : fallback
      } catch { return fallback }
    },
    async listPages() {
      const result = await request('/pages')
      if (!result || result.siteId !== config.siteId || !Array.isArray(result.pages)) throw new Error('Invalid CMS response')
      return result.pages.filter(page => isPage(page, page?.slug))
    },
    async check() {
      try { return { ok: true, pages: (await this.listPages()).length } }
      catch { return { ok: false, error: 'API unavailable or invalid site configuration' } }
    },
  }
}
