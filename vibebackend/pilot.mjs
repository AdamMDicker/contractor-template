import { createVibeClient } from './connector.mjs'
import config from './pilot-config.mjs'

export async function applyPilotContent(root, client) {
  const title = root.querySelector('[data-vibe="services-title"]')
  const body = root.querySelector('[data-vibe="services-body"]')
  if (!title || !body || !client) return false
  const page = await client.getPage('services', null)
  // Only the two mapped plain-text fields can change. Keep the original design.
  if (!page || !page.title?.trim() || !page.body?.trim() || page.title.length > 80 || page.body.length > 250) return false
  title.textContent = page.title
  body.textContent = page.body
  return true
}
if (typeof document !== 'undefined' && config) {
  applyPilotContent(document, createVibeClient(config)).catch(() => {})
}
