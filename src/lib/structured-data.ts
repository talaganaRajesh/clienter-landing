/**
 * Schema.org structured-data builders (JSON-LD). Rendered via <JsonLd>.
 *
 * What each type earns today (checked against Google's docs, 2026-12-22):
 * Article, BreadcrumbList and Organization/WebSite (logo, site name) feed real
 * Google features. SoftwareApplication needs genuine reviews to qualify for a
 * rich result, so here it only describes the product. FAQPage rich results were
 * retired in 2026 and the sitelinks search box in 2024: FAQPage stays only where
 * the same questions are visible on the page. Never add invented ratings.
 */
import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  SOCIAL_URLS,
  CONTACT,
  FOUNDER,
} from '@/lib/site'
import { PLAN_PRICES } from '@/lib/pricing'
import { FEATURE_PAGES } from '@/lib/feature-pages'

const LOGO = `${SITE_URL}/logo.png`
const ORG_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`
const APP_ID = `${SITE_URL}/#software`
const FOUNDER_ID = `${SITE_URL}/#founder`

/** The brand entity. */
export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE_NAME,
    // The domain is the one alternate name that tells this Clienter apart from
    // the unrelated clienter.ai.
    alternateName: 'clienter.co.in',
    url: SITE_URL,
    logo: LOGO,
    description: SITE_DESCRIPTION,
    email: CONTACT.general,
    // The founder's personal profiles belong on the Person, not on the
    // Organization. `sameAs` is an identity claim: listing instagram.com/
    // talagana.rajesh and linkedin.com/in/talaganarajesh under the Organization
    // told Google the company and the person are the same entity, which blurs a
    // brand already competing for its own name against clienter.ai.
    founder: {
      '@type': 'Person',
      // Stable @id so this and the Person node on /about are understood as one
      // node rather than two unconnected assertions about the same human.
      '@id': FOUNDER_ID,
      name: FOUNDER.name,
      jobTitle: FOUNDER.role,
      url: `${SITE_URL}/about`,
      worksFor: { '@id': ORG_ID },
      sameAs: SOCIAL_URLS,
    },
    // TODO(owner): add brand-owned profiles here once they exist (a Clienter
    // LinkedIn company page, a Clienter X account, Crunchbase, a claimed G2 or
    // Capterra listing). Deliberately omitted rather than filled with the
    // founder's personal URLs — a wrong `sameAs` is worse than none.
    // Sold worldwide, so this says so rather than naming a single country.
    // NOTE: an earlier comment here claimed that setting 'IN' had suppressed
    // the entity for US/UK/AU/CA queries. That causal claim is unsupported —
    // `areaServed` is not among the Organization properties Google documents
    // as recognised. Keep the honest value; do not build theory on it. The
    // real worldwide-vs-India signal is the .co.in ccTLD (see
    // docs/seo-audit-2026-12.md §4).
    areaServed: 'Worldwide',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: CONTACT.support,
      availableLanguage: ['English'],
    },
  }
}

/** The site itself. Google reads the site name from this node on the home page. */
export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    alternateName: 'clienter.co.in',
    description: SITE_DESCRIPTION,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en',
  }
}

/**
 * One Offer per plan and billing region: USD (PayPal, rest of world) and INR
 * (Razorpay, India). Prices come from PLAN_PRICES. Plan LIMITS are deliberately
 * absent: this is emitted on every page, and limits are published only on
 * /pricing, where they can be kept in step with the app.
 */
function planOffers() {
  return PLAN_PRICES.flatMap((plan) =>
    (['USD', 'INR'] as const).map((currency) => {
      const price = String(currency === 'USD' ? plan.usd : plan.inr)
      return {
        '@type': 'Offer',
        name: `${plan.name} (monthly, ${currency === 'USD' ? 'USD' : 'INR, India'})`,
        price,
        priceCurrency: currency,
        ...(price === '0'
          ? {}
          : {
              priceSpecification: {
                '@type': 'UnitPriceSpecification',
                price,
                priceCurrency: currency,
                unitText: 'MONTH',
              },
            }),
        ...(currency === 'INR'
          ? { eligibleRegion: { '@type': 'Country', name: 'India' } }
          : {}),
        availability: 'https://schema.org/InStock',
        url: `${SITE_URL}/pricing`,
      }
    }),
  )
}

/** The product — with the three-tier pricing offers. */
export function softwareApplicationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': APP_ID,
    name: SITE_NAME,
    // 'Web, Android' — not 'Web, iOS, Android'. There is a real Android build
    // (see /download) but no iOS app; claiming one we don't ship is exactly the
    // kind of mismatch that gets rich results suppressed.
    operatingSystem: 'Web, Android',
    applicationCategory: 'BusinessApplication',
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    installUrl: `${SITE_URL}/download`,
    image: LOGO,
    // Enumerate every capability so search engines and AI answer engines can
    // see the full scope of what Clienter does — and surface it for a query
    // about any single one. Derived from the feature-page registry so it never
    // drifts from the site. A product-level list: some of these are paid.
    featureList: FEATURE_PAGES.map((f) => f.navLabel),
    offers: planOffers(),
    publisher: { '@id': ORG_ID },
  }
}

/**
 * The sideloaded Android APK offered on /download.
 *
 * Separate from softwareApplicationSchema() (which describes the SaaS product
 * and its pricing tiers) because this one describes a downloadable binary —
 * different downloadUrl, fileSize and softwareVersion. Keep the arguments in
 * step with the release constants in src/app/download/page.tsx.
 */
export function mobileApplicationSchema(opts: { version: string; fileSize: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: `${SITE_NAME} for Android`,
    operatingSystem: 'Android 7.0+',
    applicationCategory: 'BusinessApplication',
    description:
      'Manage clients, leads, projects, invoices and payments from your Android phone with the Clienter app.',
    softwareVersion: opts.version,
    fileSize: opts.fileSize,
    downloadUrl: `${SITE_URL}/clienter.apk`,
    installUrl: `${SITE_URL}/download`,
    url: `${SITE_URL}/download`,
    image: LOGO,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    isRelatedTo: { '@id': APP_ID },
    publisher: { '@id': ORG_ID },
  }
}

/** Q&A markup. Only for questions that are visible on the same page. */
export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
}

/** Breadcrumb trail. Pass [{ name, path }] from home to the current page. */
export function breadcrumbSchema(crumbs: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: c.path === '/' ? SITE_URL : `${SITE_URL}${c.path}`,
    })),
  }
}

/**
 * Blog-post schema. datePublished/dateModified are ISO dates; author is a plain
 * name, linked to the founder's node when it is the founder. Publisher resolves
 * to our Organization node.
 */
export function articleSchema(opts: {
  headline: string
  description: string
  path: string
  datePublished: string
  dateModified?: string
  authorName: string
  image: string
}) {
  const url = `${SITE_URL}${opts.path}`
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: opts.headline,
    description: opts.description,
    image: opts.image,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    author:
      opts.authorName === FOUNDER.name
        ? { '@type': 'Person', '@id': FOUNDER_ID, name: FOUNDER.name, url: `${SITE_URL}/about` }
        : { '@type': 'Person', name: opts.authorName },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    isPartOf: { '@id': WEBSITE_ID },
    inLanguage: 'en',
  }
}

/**
 * Product + plan offers for the pricing page. Plain Offers rather than an
 * AggregateOffer, which Google documents for one product sold by several
 * merchants, not for plan tiers. aggregateRating is deliberately omitted: we do
 * not fabricate ratings without real reviews.
 */
export function pricingProductSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${SITE_URL}/pricing#product`,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    brand: { '@type': 'Brand', name: SITE_NAME },
    image: LOGO,
    url: `${SITE_URL}/pricing`,
    isRelatedTo: { '@id': APP_ID },
    offers: planOffers(),
  }
}

/** One glossary term, as a member of the Clienter glossary. */
export function definedTermSchema(t: { term: string; definition: string; path: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    '@id': `${SITE_URL}${t.path}#term`,
    name: t.term,
    description: t.definition,
    url: `${SITE_URL}${t.path}`,
    inDefinedTermSet: {
      '@type': 'DefinedTermSet',
      '@id': `${SITE_URL}/glossary#terms`,
      name: `${SITE_NAME} glossary`,
      url: `${SITE_URL}/glossary`,
    },
  }
}

/**
 * ItemList for hub/index pages (blog index, tools hub, glossary hub, comparisons
 * hub). Helps Google understand the page as a curated list of links.
 */
export function itemListSchema(items: { name: string; path: string }[], listName?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    ...(listName ? { name: listName } : {}),
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      url: `${SITE_URL}${it.path}`,
    })),
  }
}
