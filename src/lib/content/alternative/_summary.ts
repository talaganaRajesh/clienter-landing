import type { AlternativeSummaryRow } from './_type'

/**
 * Rows for the at-a-glance table on the three plural alternatives pages. Each
 * page picks the five tools it covers. Every figure here is one the pages
 * already state in full, read from the vendor's pricing page on 2026-10-04;
 * change it in both places.
 */
export const SUMMARY_ROWS = {
  clienter: {
    tool: 'Clienter',
    bestFor: 'Small teams with several live website or software projects',
    startingPrice: '$19 a month, flat (₹399 in India)',
    freePlan: 'Yes, free forever',
  },
  honeybook: {
    tool: 'HoneyBook',
    bestFor: 'Creatives in the US and Canada who want a polished booking flow',
    startingPrice: '$36 a month',
    freePlan: 'No, free trial',
  },
  dubsado: {
    tool: 'Dubsado',
    bestFor: 'Deep custom forms and automation',
    startingPrice: 'See their pricing page',
    freePlan: 'No, free trial',
  },
  bonsai: {
    tool: 'Bonsai',
    bestFor: 'Solo freelancers who want time tracking and bookkeeping',
    startingPrice: '$15 per user a month',
    freePlan: 'No, 7-day trial',
  },
  plutio: {
    tool: 'Plutio',
    bestFor: 'People who want to configure everything themselves',
    startingPrice: '$19 a month, 9 active clients',
    freePlan: 'No, free trial',
  },
  moxie: {
    tool: 'Moxie',
    bestFor: 'Solo freelancers who want something simple',
    startingPrice: 'About $12 a month',
    freePlan: 'No, free trial',
  },
} satisfies Record<string, AlternativeSummaryRow>
