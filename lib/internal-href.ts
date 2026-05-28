/**
 * Optional trailing slash for canonical URLs in metadata/sitemaps (site uses
 * `trailingSlash: false` in next.config.js).
 *
 * Do NOT use on next/link `href` — pass paths like `/about` only.
 *
 * @see https://nextjs.org/docs/app/api-reference/config/next-config-js/trailingSlash
 */
export function withTrailingSlash(path: string): string {
  if (!path || path === '/' || path === '#') return path
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('mailto:') ||
    path.startsWith('tel:')
  ) {
    return path
  }
  return path.endsWith('/') ? path : `${path}/`
}