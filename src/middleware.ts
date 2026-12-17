import { NextResponse, type NextRequest } from 'next/server'

/**
 * Forward the visitor's real IP to the APP on proxied requests.
 *
 * Business pages, /agencies and their /api/public/* posts are rewritten to
 * app.clienter.co.in (see next.config.js). The app rate-limits those routes per
 * IP, and behind this proxy the connecting IP it sees would be Vercel's — every
 * visitor would share one quota. So this attaches the IP Vercel gave US, plus a
 * shared secret the app checks before trusting it (getClientIp in the app's
 * src/lib/rate-limit.ts). Without CLIENTER_PROXY_SECRET set, nothing is added
 * and the app falls back to its own view of the IP.
 */
export function middleware(req: NextRequest) {
  const secret = process.env.CLIENTER_PROXY_SECRET
  if (!secret) return NextResponse.next()

  const ip =
    req.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip')?.trim() ||
    ''
  if (!ip) return NextResponse.next()

  const headers = new Headers(req.headers)
  headers.set('x-clienter-client-ip', ip)
  headers.set('x-clienter-proxy-secret', secret)
  return NextResponse.next({ request: { headers } })
}

// Only the paths that can end up proxied: the marketplace, the public API, and
// single-segment (+ sub-path) business handles. Static files and Next internals
// never — and neither do this site's OWN marketing routes, which are statically
// served (an unknown junk sub-path like /pricing/zzz can still fall through to
// the app rewrite without the forwarded IP, but only such non-existent URLs do).
// On Vercel the middleware is metered per
// invocation and runs ahead of the edge cache, so firing it on every /pricing,
// /features/* etc. (and their RSC prefetches) was pure cost for no effect. The
// negative lookahead below lists every dotless top-level marketing segment and
// anchors each on a segment boundary — `(?:/|$)` — so a genuine business slug
// like `about-studio` or `forge-labs` is NOT swallowed by the `about`/`for`
// prefixes and still gets its real IP forwarded. Dotted paths (llms.txt,
// sitemap.xml, every static asset) are already excluded by `.*\\..*`. A new
// marketing route that is forgotten here simply keeps today's behaviour
// (middleware runs) — safe, just unoptimised — so keep this in sync with the
// top-level folders in src/app. The app reserves all of these as RESERVED_SLUGS,
// so none can collide with a real business handle.
export const config = {
  matcher: [
    '/agencies/:path*',
    '/agencies',
    '/api/public/:path*',
    '/((?!_next/|api/|(?:about|alternatives|blog|business-management-software|client-management-software|client-portal-for-web-design-clients|compare|contact|cookies|crm-for-freelancers|crm-for-web-development-agency|demo|docs|download|faq|features|for|glossary|help|how-it-works|invoice|opengraph-image|pricing|privacy|project-management-crm|refund|security|templates|terms|time-converter|tools)(?:/|$)|.*\\..*).+)',
  ],
}
