import { defineRouteMiddleware } from '@astrojs/starlight/route-data'
import menu from './docs-menu.json'

/** The version of a page of the documentation: the longest address that matches. */
export function getVersion(id: string) {
  const path = `/${id}/`
  return menu.filter(({ href }) => path.includes(href)).sort((a, b) => b.href.length - a.href.length)[0]
}

function getLinks(entries: any[]): any[] {
  return entries.flatMap(entry => (entry.type === 'group' ? getLinks(entry.entries) : entry))
}

export const onRequest = defineRouteMiddleware(context => {
  const route = context.locals.starlightRoute
  const version = getVersion(route.id)
  if (!version) return

  // Only show the menu of this version, and do not go from one version to another at its ends.
  const group: any = route.sidebar.find(({ label }) => label === version.version)
  route.sidebar = group.entries
  const hrefs = getLinks(route.sidebar).map(({ href }) => href)
  if (route.pagination.prev && !hrefs.includes(route.pagination.prev.href)) route.pagination.prev = undefined
  if (route.pagination.next && !hrefs.includes(route.pagination.next.href)) route.pagination.next = undefined

  // The documentation is only in English: tell search engines to keep that page, and announce no translation.
  route.head = route.head.filter(({ attrs }) => !attrs?.hreflang)
  if (route.isFallback) {
    const canonical = route.head.find(({ attrs }) => attrs?.rel === 'canonical')
    if (canonical?.attrs) canonical.attrs.href = String(canonical.attrs.href).replace('/fr/', '/')
  }
})
