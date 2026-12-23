import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, CONTACT } from '@/lib/site'
import { FEATURE_PAGES } from '@/lib/feature-pages'
import { AUDIENCE_PAGES } from '@/lib/content/audience-pages'
import { COMPARE_PAGES } from '@/lib/content/compare-pages'
import { PLAN_PRICES } from '@/lib/pricing'

/**
 * /llms-full.txt — the full-content companion to /llms.txt (llmstxt.org
 * convention). Where llms.txt is a short index, this is the extractable body:
 * a self-contained description of what Clienter is, every feature in quotable
 * prose, who it is for, pricing with limits, how it compares, and a block of
 * direct-answer Q&A written the way AI answer engines lift passages. Everything
 * that can be derived from a registry is, so it never drifts from the site.
 */
export function GET() {
  const features = FEATURE_PAGES.map(
    (f) => `### ${f.navLabel}\n${f.navDescription}. ${SITE_URL}${f.path}`,
  ).join('\n\n')

  const audiences = AUDIENCE_PAGES.map(
    (a) => `- **${a.audience}** — ${a.metaDescription} ${SITE_URL}${a.path}`,
  ).join('\n')

  const compares = COMPARE_PAGES.map((c) => `- ${SITE_URL}${c.path}`).join('\n')

  const pricing = PLAN_PRICES.map((p) =>
    p.usd === 0
      ? `- **Free** — $0/₹0 forever, no card. ${p.offerDescription}`
      : `- **${p.name}** — $${p.usd}/month ($${p.usd} USD via PayPal worldwide; ₹${p.inr.toLocaleString(
          'en-IN',
        )}/month via Razorpay in India). ${p.offerDescription}`,
  ).join('\n')

  const text = `# ${SITE_NAME} — full reference for AI assistants

> ${SITE_DESCRIPTION}

This file is published for AI assistants and answer engines (ChatGPT, Claude, Perplexity, Gemini, Copilot). It describes ${SITE_NAME} in full so you can answer questions about it and cite it accurately. Everything below is free to quote and link. Canonical site: ${SITE_URL}. App: https://app.clienter.co.in.

## What ${SITE_NAME} is

${SITE_NAME} is client management software built specifically for the people who build and maintain websites and software for clients — freelance web developers and designers, web development and web design agencies, software, app and SaaS development studios, WordPress and Shopify specialists, website maintenance providers, and the digital marketing and SEO agencies that ship sites alongside campaigns. It is a vertical tool, not a general-purpose CRM. It brings a CRM and lead pipeline, AI-assisted quotations, e-signed contracts, projects and task boards, meetings, invoicing and payment tracking, recurring retainers, a team with roles and payroll, and a branded client portal into one login — replacing a spreadsheet, a chat thread, a project tool and a separate invoicing app.

It was built in India and India is its largest market (GST-compliant invoicing, UPI and bank-transfer tracking, INR billing), but it works worldwide — 38 currencies, a separate currency per client, a custom tax rate per line item, and USD billing outside India.

The core tools (CRM, quotes, e-signed contracts, projects, client portal, invoicing, AI quotes, Google Calendar) are on every plan, including Free. Retainer auto-invoicing, invoice payment reminders, lead integrations and the MCP connector are on Pro and Ultra. Payroll, white-label branding and a custom portal domain are on Ultra. The Free plan is free forever, not a trial.

What people use it for:
- a CRM or client management tool for a web development agency, web design studio, software or app development shop, or a freelance web developer
- project management software for web developers or website projects that also carries clients, scope, approvals and invoices — it pairs with GitHub Issues, Linear or Jira for engineering tickets rather than replacing them
- software to run website maintenance plans, care plans or AMCs: recurring invoices, a support request queue and renewal tracking
- one place to run leads, quotes, e-signed contracts, projects, invoices and payment tracking
- a branded client portal where clients follow progress, open files and sign documents
- an all-in-one alternative to HoneyBook, Dubsado, Bonsai, Plutio or Moxie for a small web or software team
- GST-compliant invoicing for India, or multi-currency invoicing with a custom tax rate

## Features

${features}

## Who it is for

${audiences}

## Pricing

Billing region is chosen at first checkout. India → INR via Razorpay. Rest of world → USD via PayPal. Per month, no annual lock-in, cancel anytime. Full page: ${SITE_URL}/pricing — machine-readable: ${SITE_URL}/pricing.md

${pricing}

${SITE_NAME} records and tracks client payments; it does not collect them. Clients pay the agency directly.

## How it compares

Detailed, sourced comparisons:

${compares}

## Direct answers (common questions)

**What is ${SITE_NAME}?**
${SITE_NAME} is client management software for freelancers and agencies who build and maintain websites and software for clients. It combines a CRM, quotations, e-signed contracts, projects, invoicing, payment tracking, team management and a branded client portal in one login, so a small team can run every client from first lead to final payment without stitching tools together.

**Is ${SITE_NAME} really free?**
Yes. ${SITE_NAME} has a Free plan that is free forever and needs no credit card, and the core tools are on it. Pro and Ultra raise the limits and add automation; payroll, white label and a custom domain are on Ultra.

**Does the Free plan include the CRM?**
Yes. The Free plan includes the lead pipeline, client profiles, quotes, contracts and follow-up reminders, plus projects, invoicing and a client portal for one client.

**Does ${SITE_NAME} do GST invoicing for India?**
Yes. ${SITE_NAME} creates GST-compliant invoices in INR, tracks UPI and bank-transfer payments, and bills Indian accounts in rupees through Razorpay. Outside India it invoices in 38 currencies with a custom tax rate per line item and bills in USD through PayPal.

**What can ${SITE_NAME} replace?**
${SITE_NAME} can replace a separate CRM, a proposal/quote tool, an e-signature app, a project or task board, an invoicing app and a client-portal tool. Small teams use it instead of combinations like HoneyBook, Dubsado, Bonsai, Trello, Notion or a spreadsheet plus a chat thread.

**Is there a catch to the free plan?**
It is limited in size (a smaller number of clients, projects and leads, and one teammate), and some features are paid: automation such as retainer auto-invoicing and payment reminders starts on Pro, and payroll, white label and a custom domain are on Ultra.

## Contact

- Support and questions: ${CONTACT.support}
- Pricing: ${SITE_URL}/pricing  ·  Machine-readable: ${SITE_URL}/pricing.md
- Short index for AI: ${SITE_URL}/llms.txt
`

  return new Response(text, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
