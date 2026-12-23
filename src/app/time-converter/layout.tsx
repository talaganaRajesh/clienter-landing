import type { Metadata } from 'next'
import { JsonLd } from '@/components/marketing/JsonLd'
import { pageMetadata, SITE_URL } from '@/lib/site'
import { breadcrumbSchema } from '@/lib/structured-data'

/**
 * Server layout for the Time Converter. The tool itself is a full-screen client
 * component and can't export metadata, so the SEO surface — title, description,
 * canonical, OG, and structured data — lives here, wrapping it.
 */
export const metadata: Metadata = pageMetadata({
  title: 'Time Zone Converter — Convert Time Across Any Timezone',
  description:
    'A free time zone converter. Convert instantly between IST, UTC, EST, PST, GMT and 200+ zones. Pick two zones, set a time, see it side by side.',
  path: '/time-converter',
  keywords: [
    'time zone converter',
    'time converter',
    'convert time between time zones',
    'IST to EST converter',
    'UTC to IST converter',
    'world clock converter',
    'timezone converter online',
    'meeting time planner',
  ],
})

const webAppSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Time Zone Converter',
  url: `${SITE_URL}/time-converter`,
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web',
  description:
    'Free online time zone converter — convert time instantly between IST, UTC, EST, PST, GMT and 200+ timezones worldwide.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
  publisher: { '@id': `${SITE_URL}/#organization` },
  isPartOf: { '@id': `${SITE_URL}/#website` },
}

export default function TimeConverterLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={[
          webAppSchema,
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Time Converter', path: '/time-converter' },
          ]),
        ]}
      />
      {children}
    </>
  )
}
