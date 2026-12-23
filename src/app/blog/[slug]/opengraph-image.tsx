import { ImageResponse } from 'next/og'
import { SITE_NAME } from '@/lib/site'
import { BLOG_BY_SLUG } from '@/lib/content/blog'
import { OG_LOGO } from '../../og-logo'

/**
 * Share image for one blog post: the site card (app/opengraph-image.tsx) with
 * the post's title as the headline. Also used as the BlogPosting image, which
 * Google wants to represent the article rather than be a logo.
 */
// Edge, like the site card: the Node version of next/og cannot run on Windows
// ("Invalid URL"), so prerendering these would break local builds.
export const runtime = 'edge'
export const alt = `${SITE_NAME} blog`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage({ params }: { params: { slug: string } }) {
  const title = BLOG_BY_SLUG[params.slug]?.title ?? `${SITE_NAME} blog`
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'linear-gradient(135deg, #ffffff 0%, #fffaf5 60%, #ffeedd 100%)',
          color: '#1c1917',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Brand row — real Clienter logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={OG_LOGO}
            width={68}
            height={68}
            alt=""
            style={{ borderRadius: '16px' }}
          />
          <div style={{ fontSize: '42px', fontWeight: 800, letterSpacing: '-1px' }}>
            {SITE_NAME}
          </div>
        </div>

        {/* Headline — every multi-child div sets display:flex (Satori requires it) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontSize: '64px',
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: '-2px',
              maxWidth: '980px',
            }}
          >
            <span>{title}</span>
          </div>
        </div>

        {/* Footer row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            fontSize: '28px',
            fontWeight: 600,
          }}
        >
          <span style={{ color: '#ea580c' }}>clienter.co.in</span>
          <span style={{ color: '#d6d3d1' }}>•</span>
          <span style={{ color: '#78716c' }}>For people who build websites and software</span>
        </div>
      </div>
    ),
    size
  )
}
