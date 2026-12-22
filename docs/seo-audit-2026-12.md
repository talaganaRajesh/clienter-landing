# SEO audit & strategy — December 2026

**Date:** 18 December 2026
**Method:** full crawl of all 413 live sitemap URLs plus the 95 app-generated profile URLs; live
Google SERP checks in a real browser; three parallel research passes (commercial SERPs, brand entity,
informational/AI answer engines).
**Status:** code fixes applied locally, build + type-check green, re-crawled and verified. **Nothing
committed, nothing pushed, nothing deployed, nothing submitted anywhere.**

---

## 0. The headline: the site wins in India and is invisible in the US

Checked in a real browser against Google, **depersonalised** (`&pws=0`) and forced to each country
(`&gl=in` / `&gl=us`), on 18 December 2026. The country split is the whole story:

| Query | India (`pws=0&gl=in`) | United States (`pws=0&gl=us`) |
|---|---|---|
| `clienter` | **clienter.co.in #1**, with a five-link sitelinks block | **`clienter.ai` ranks #1 with sitelinks.** clienter.co.in is demoted below it |
| `clienter` — AI Overview | Names both, leading with clienter.co.in | *"Clienter **most commonly refers to Clienter AI** (clienter.ai)"* — clienter.co.in is a secondary mention, "a similarly named CRM for freelancers" |
| `crm for web development agency` | **clienter.co.in ranks and is cited in the AI Overview** (`/for/web-design-agencies`) | **Absent from the results entirely.** The AI Overview names Workspace369, Teamwork, Productive, Task Session, HubSpot, Pipedrive, Bonsai |
| `site:clienter.co.in` | Indexed, 10+ pages of results — **not** an indexing problem | — |

**Bing:** `site:clienter.co.in` reports **234 results** against 413 sitemap URLs. Bing's counts are
approximate, but it indicates roughly half the site is known to Bing — which matters beyond Bing's
own share, because Bing is one of the providers grounding ChatGPT's search answers. This is the gap
IndexNow (§1.6) exists to close.

### What this means

**The good news is real.** In India the November 2026 decision to abandon generic CRM head terms and
go deep on one vertical — people who build websites and software for clients — is working: the site
ranks and is cited by Google's own AI Overview for its flagship commercial term. Extend that
strategy; do not revisit it.

**The bad news is the brief's actual goal.** The stated ambition is to rank *"not only for India…
for anyone in the world."* On that measure the site currently does not rank at all in the US, for
either its brand name or its best commercial term. Two causes, both documented below:

1. **`.co.in` is a country-code TLD.** Google's current documentation says ccTLDs give *"a strong
   signal … that your site is explicitly intended for a certain country"*, `.in` is not on Google's
   published generic-ccTLD exception list, and the Search Console setting that used to override
   country association **was removed on 24 August 2022**. See §4.3a — including the fact that a gTLD
   appears to be available in the same account.
2. **A different company owns the brand name abroad.** `clienter.ai` is Clienter Technologies Pvt
   Ltd. It outranks clienter.co.in for the bare brand token in the US, and Google's AI Overview there
   now treats *it* as the primary "Clienter". See §1.5 and §4.3.

### A correction to an earlier draft of this document

An earlier pass read these same SERPs **while signed in, with clienter.co.in marked as a "Favorite"
source in Google's Preferred Sources feature**, and concluded the site ranked #1 for both queries
worldwide. That was a personalisation artefact. Re-run with `pws=0` and `gl=us`, clienter.co.in
disappears from the commercial query and loses the brand query to clienter.ai. **Anyone checking
rankings for this site must use `&pws=0` and an explicit `&gl=`, or they will read their own
favourites back to themselves.**

Even the depersonalised reads are an approximation — `gl` is not the same as querying from inside the
country. **Search Console remains the only instrument that settles this,** and it is still not set
up (§4.1).

---

## 1. What was wrong, and is now fixed in code

All of these were found by crawling the live site, not by reading the repo. Verification method: crawl
the live site to a baseline, build locally, serve the production build, crawl all 413 URLs again, and
diff **per URL**. Result:

| Signal | Live | After | Note |
|---|---|---|---|
| `og:image` missing | **409** | **0** | |
| `hreflang` missing | **218** | **0** | |
| `og:locale` missing | **218** | **0** | |
| Titles > 60 chars | **86** | **24** | remaining 24 are long authored doc titles, not duplication |
| Titles > 65 chars | **40** | **2** | |
| Titles naming the brand twice | **103+** | **0** | |
| HTTP 200 | 413/413 | 413/413 | unchanged |
| Self-referencing canonical | 413/413 | 413/413 | unchanged |
| Exactly one `<h1>` | 413/413 | 413/413 | unchanged |
| JSON-LD parses | 413/413 | 413/413 | unchanged |
| `noindex` pages | 0 | 0 | unchanged |

Title diff, per URL: **182 unchanged, 231 changed.** Of the 231, 226 are purely the removal of a
redundant second " · Clienter" (138 `/docs`, 78 `/help`, 7 `/compare`, plus `/download`, `/demo`,
`/glossary` and a blog category) and 5 are the deliberate copy rewrites in §1.3 and §1.5. **Exactly
one title got longer** — the homepage, by two characters, which is the brand-name fix. Four doc/help
titles lost their brand suffix because, once the duplicate tail was stripped, the title still exceeded
the 60-character budget; those titles went from 74–86 characters to 54–69, so the suffix had never
been visible in a SERP anyway. Four meta descriptions changed: the four hub pages in §1.3.

| # | Defect | Reach | After |
|---|---|---|---|
| 1 | **`og:image` absent** | **409 of 413 URLs** | 0 |
| 2 | **No `hreflang`, no `og:locale`** on the whole `/docs` and `/help` tree | 218 URLs | 0 |
| 3 | **Double-branded, over-long titles** | 103 doc titles; 86 titles > 60 chars | 0 double-branded; 24 > 60 chars |
| 4 | **Off-niche and India-locked hub copy** | `/about`, `/for`, `/blog`, `/compare` | Rewritten to the niche, de-geo-locked |
| 5 | **`Organization.sameAs` pointed at the founder's personal profiles** | Site-wide JSON-LD | Moved to the `founder` Person node |
| 6 | **The homepage title never said "Clienter"** | The one page that most needed it | Brand now leads the title |
| 7 | **No IndexNow** | Whole site | Key file + submitter added (not run) |
| 8 | **`public/clienter logo.png`** — space in the filename | Blocks directory uploads | Added `clienter-logo.png`; **the original is kept** so no deployed hotlink breaks |

### 1.1 `og:image` missing on 409 of 413 pages — the biggest single defect

Only `/`, `/time-converter`, `/docs` and `/help` emitted an `og:image`. Every other URL — `/pricing`,
every `/compare/*`, every `/for/*`, every blog post, every feature page — shared as a **bare link**
with no card image on LinkedIn, X, WhatsApp, Slack and Facebook.

**Cause:** the root `app/opengraph-image.tsx` file convention does not survive onto pages that declare
their own `openGraph` block — which is every page built by `pageMetadata()`. The four pages that
worked were the four that happened not to declare one at that level. This is a Next.js
metadata-merge-order behaviour, not a missing file; `/opengraph-image` has been generating correctly
all along, it simply was not being referenced.

**Fix:** `pageMetadata()` now emits the image explicitly, with width, height and alt, plus the Twitter
image. One place, deterministic, no longer dependent on merge order.

**Why it matters beyond cosmetics:** every piece of outreach, every directory submission, every
founder post linking a Clienter page has been rendering as a grey rectangle. Share click-through is
the first step in the only lever research says actually works for a small brand (§3).

### 1.2 `/docs` and `/help` bypassed the central metadata builder

139 `/docs` + 79 `/help` URLs — **53% of the site** — hand-rolled their metadata objects. They
therefore shipped no `hreflang`, no `og:locale`, no `og:image`, and let the root title template append
a second brand to titles that already ended in "— Clienter Docs":

```
<title>Task Cards — Labels, Priority, Assignees &amp; More — Clienter Docs · Clienter</title>   86 chars
<title>Task Cards — Labels, Priority, Assignees &amp; More · Clienter</title>                   58 chars
```

Both routes now go through `buildMetadata()` like everything else. Two supporting changes:

- `brandedTitle()` no longer appends the brand to a title that already contains it — a general policy
  fix that also cleans up `/about`.
- `stripDocsBrandTail()` in `src/lib/docs/content.ts` removes the redundant "— Clienter Docs" tail
  from the 100 titles that carry it. Descriptive tails that merely begin with the brand
  ("— Clienter Security", "— Clienter Marketplace") are deliberately left alone: they carry meaning.

Titles over 60 characters: **86 → 24**. Over 65: **40 → 2**.

### 1.3 Live copy still contradicted the November niche decision

These were live, not stale index entries:

| URL | Was | Problem |
|---|---|---|
| `/about` | `About Clienter — Built for Indian Freelancers` | Geo-locks a product sold worldwide; names a retired audience |
| `/for` | `…whether you're a freelancer, web or design agency, marketer, writer, photographer, consultant, or creative. Built for India.` | Names **four retired audiences** and geo-locks |
| `/blog` | `Practical guides for freelancers and agencies in India` | Geo-locks |
| `/compare` | `Compare Clienter to Other CRM & Freelance Tools` + `₹ pricing` | Off-niche framing; currency-locks |

`/about` also carried a rolling "who it's for" marquee listing Photographers, Consultants, Copywriters
and Content creators — the exact audiences retired in November, still being advertised on the page
Google ranks for "about clienter". All rewritten to the vertical, with the geo locks removed.

This mattered more than it looks: `/llms.txt` tells AI answer engines, in as many words, that Clienter
is *not* for photographers, videographers, consultants or coaches — while `/for` told human visitors
and crawlers that it is. Contradicting your own positioning is the one thing a topical-authority
strategy cannot survive.

### 1.4 `Organization.sameAs` was an identity claim about the wrong entity

`sameAs` listed `instagram.com/talagana.rajesh`, `linkedin.com/in/talaganarajesh`,
`youtube.com/@talaganarajesh` and `x.com/talaganaRajesh` — four **personal** profiles — on the
**Organization** node. In schema.org terms that asserts the company and the person are the same
entity.

That is worth fixing for a brand that is already fighting for its own name: **`clienter.ai` is a
different company using the same brand name**, ranking directly below Clienter for `clienter`, and
Google's AI Overview for that query now opens by disambiguating the two ("Because two closely related
products show up under the name, it helps to separate them…"). Muddy entity signals are the last thing
this brand needs.

It was in fact the strongest form of the error, not a judgement call: `/about` declared the **same
four URLs** as the `sameAs` of a `Person` node, while the site-wide markup declared them as the
`sameAs` of the `Organization`. schema.org defines `sameAs` as a URL that *"unambiguously indicates
the item's identity"* — so the site was asserting that one identity unambiguously belonged to two
different things. Google's own Organization documentation uses the possessive: *"a URL to **your
organization's** profile page"*.

The profiles now sit on a proper `founder` Person node with `jobTitle` and `url`, and that node
carries a stable `@id` (`/#founder`) matched by the Person node on `/about`, whose `worksFor` now
references the Organization by `@id` instead of restating it inline. The two nodes join into one
graph rather than sitting beside each other unconnected.

`Organization.sameAs` is **deliberately left absent**, with a TODO, rather than filled with guesses.
The honest reason is uncomfortable: **there is nothing to point it at.** No Clienter LinkedIn company
page exists (verified 404), no GitHub org (404), no SaaSHub listing (404), no Wellfound profile
(404). The fix is not swapping URLs — it is creating the profiles first. See §4.

*A note on what is not claimed:* no Google documentation states that this conflation carries a
measurable penalty, and none is asserted here. The argument is simpler and does not need Google's
blessing — the markup was telling machines that the company and the founder were the same entity.

### 1.5 The homepage title did not contain the brand name

```
<title>Client Management Software for Agencies &amp; Freelancers</title>
```

53 characters. `brandedTitle()` appends " · Clienter" only when the result stays inside the
60-character budget — 53 + 11 = 64, so it was silently dropped. Every *inner* page got the brand
suffix; the homepage, the single most important page for the brand entity, was the only page on the
site whose title never said "Clienter".

That is worse than it sounds for this particular brand, for three compounding reasons:

- **A different company holds the same name, and wins it abroad.** `clienter.ai` is **Clienter
  Technologies Pvt Ltd**, an India-registered AI operations platform for service firms that lists
  *agencies* among its targets — same name, same country, overlapping buyer. Verified on a
  depersonalised US SERP: **it ranks #1 for `clienter` and clienter.co.in does not**, and Google's AI
  Overview there states that "Clienter" *"most commonly refers to Clienter AI"*. In India the
  position is reversed (§0). The brand token is not unowned — it is **split by country**.
- **"Clienter" is a near-miss of the most common noun in its own category, in several languages.**
  `klienter` is the ordinary plural of *klient* in Norwegian Bokmål and Swedish; *cliente* covers
  Spanish, Italian and Portuguese; *client* covers English. This is not a coined, ownable name like
  Figma or Notion — the name itself invites the ambiguity.
- **There is even a third claimant.** A Rust crate named `clienter` on docs.rs appears in the US
  AI Overview for the brand query as one of three "main matches".

The title now reads `Clienter — Client Management Software for Agencies` (50 characters, brand
leading). "& Freelancers" moved to the description, which still carries it; the brand name has no
second home.

### 1.6 IndexNow

Added: `public/ee41acc9de3065daf2b75fcb15a86f2a.txt` (the ownership key) and
`scripts/indexnow-submit.mjs` (dry-run by default, `--send` to submit, `--only` for a changed-URL
subset).

Verified against primary sources: indexnow.org's FAQ lists **Bing, Yandex, Naver, Seznam.cz, Yep and
Amazon**, and one submission is shared across all of them. Bing's webmaster blog (31 July 2025) ties
freshness signals to how fast updates appear in search *and* in AI-generated answers. **Google does
not participate** — it is absent from the list — so this adds nothing to Google and does not replace
the sitemap or Search Console.

**It cannot work until the key file is deployed.** The script checks for that and refuses to send.

---

## 2. What was checked and found healthy — do not spend time here

Recorded so the next pass doesn't re-audit it.

- **Status codes:** 413/413 return 200. No redirect chains, no errors, no soft 404s.
- **Canonicals:** 413/413 self-referencing and correct.
- **H1:** exactly one per page, 413/413.
- **JSON-LD:** 413/413 parse; no page is missing structured data.
- **`www` → apex:** now **308 Permanent**. This resolves `needs-owner-input.md` §1.4, which recorded
  a 307. Someone changed it in the Vercel dashboard; it is correct now.
- **Retired `/for` pages:** all seven 308-redirect to the right in-niche page.
- **robots.txt:** correct; all major AI bots explicitly allowed; private surfaces disallowed.
- **Performance:** compressed HTML is 52 KB (home) / 28 KB (landing pages); TTFB 0.25 s from the
  Mumbai edge on a cache hit. The 2.47 s first measurement was a cold start. **Not a problem.**
  - *Unmeasured:* field Core Web Vitals. The PageSpeed API rate-limited without a key, so lab and
    CrUX data are still unknown. INP on the homepage remains the one worth testing (Lenis smooth
    scroll + the 21-scene journey section).
- **App-generated profile pages** (`profiles-sitemap.xml`, 95 URLs): median 445 words, individual work
  items correctly `noindex`, canonicals clean. Not the thin-content liability it could have been.
  Minor: a few test-data profiles are live (one work item is titled "egsgsdg"), but those are
  `noindex`. App repo, not this one.
- **Descriptions over 160 characters (75 of them):** left alone — `needs-owner-input.md` §2 decision
  #4 deliberately accepted these.
- **`toLocaleString('en-IN')` throughout:** INR digit grouping (lakhs), not a locale signal. Correct
  as-is. Only `manifest.ts` carried a real `lang: 'en-IN'`; that is now `en`.

---

## 3. The real strategic picture

### 3.1 Aggregators do not own this niche — which is why the strategy works

Across six commercial queries, G2 / Capterra / Software Advice / TrustRadius appeared **once**, and
that once was for *insurance* agency management. A restricted check confirmed it: those sites have
category pages for "CRM software" and "client portal software", but **no page for "CRM for web
development agency" or "CRM for web designers"**.

That is the whole opportunity. The head terms are owned by review aggregators and unwinnable. The
niche-modified commercial terms are contested only by thin programmatic pages (ClickUp, Softr,
Pipedrive) and stale listicles — the article surfacing for four of six queries is Shopify Partners'
"9 Best CRM Software For Designers in **2022**". Those rank on domain authority, not merit.

**Clienter already beat them on the flagship term — in India.** The page template works; what is
missing abroad is reach, not quality (§0). The job is to repeat the page pattern on adjacent terms
*and* to fix the two structural blockers that keep it out of non-India results.

### 3.2 But on-page work alone has a ceiling, and the evidence is specific

- Lily Ray's analysis of 100 B2B "best [category] software" queries found Google AI Overviews cited
  self-promotional vendor listicles while **excluding the brand that published them from the actual
  recommendations in 69% of cases**.
- SE Ranking found review platforms appear in roughly a third of AI Overviews, with Gartner Peer
  Insights, G2 and Capterra among the five most-cited domains.

Clienter's 26 `/compare` and 12 `/alternatives` pages are exactly the self-published pattern that gets
**cited but not recommended**. They are not wasted — they ground AI about what Clienter is, and that
is visibly working in the two AI Overviews above — but they will not, by themselves, get Clienter into
"best client management software for web agencies" answers.

**The missing asset is third-party presence.** The brand's entire verified external footprint is: a
scraped WebCatalog listing, a Software Advice page (filed under the wrong category, "AI Agents for
Customer Support Software"), and an F6S entry that belongs to the *other* Clienter. That is the gap,
and §4 is where it has to be closed — by a human, because it needs accounts, submissions and real
customers willing to review.

### 3.3 llms.txt is not the lever it was built to be

Verified against primary sources, because this is worth knowing before more effort goes into it:

- **Google Search Central states it ignores `llms.txt`**, that no machine-readable AI files are needed
  to appear in Search, and that structured data is not required for generative AI features.
- **OpenAI, Anthropic and Perplexity** reference `llms.txt` only for their *own* documentation. None
  documents consuming it from third-party sites.
- Ahrefs measured ~38,000 domains with a valid file: **97% received no requests at all** in the month
  measured.

`/llms.txt`, `/llms-full.txt` and `/pricing.md` already exist, cost nothing and do no harm — **keep
them, stop investing in them, and build no more of this kind.** What the vendors *do* document is
mundane: let the search bots in (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`), and be
genuinely indexable with a snippet. Clienter's robots.txt already does the first correctly.

One real action falls out of this: **verify that Vercel's edge protection is not silently blocking
OpenAI's published SearchBot IP ranges.** That is the common real-world failure, it is invisible in
robots.txt, and OpenAI names it as an eligibility requirement.

### 3.4 Where the winnable content actually is

A clean pattern emerged, and it should drive every future content decision:

> **Queries a *client* would type** — "how much does a website cost", "website launch checklist", "how
> long does it take to build a website" — are owned by Wix, Elementor, Shopify, HubSpot and the
> hosting companies. **Unwinnable. Stop optimising them.**
>
> **Queries only someone *running* a web-build business would type** — handover, sign-off, revision
> rounds, warranty periods, a client going silent — are served by forum threads, dev.to posts, Scribd
> PDFs and raw Google Docs exports. **That is where a small brand wins.**

Highest-confidence gaps, each with weak incumbents verified by evidence URL in the research notes:

| Opportunity | Format | Why it's winnable |
|---|---|---|
| Post-launch bug-fix warranty period | Blog + contract clause | Incumbents: a GitHub Pages file, a Freshdesk article, a `.pages.dev` site, a Laracasts reply |
| Client ghosted mid-project | Blog + dormancy clause | Incumbents: two Upwork forum threads, a dev.to post |
| Website sign-off / acceptance form | **Free tool** | Incumbents: Scribd PDFs, a raw Google Docs export, generic form builders |
| Maintenance-plan pricing calculator (agency-side) | **Free tool** | Sole real incumbent is a small Spanish WordPress tool; a `.pages.dev` throwaway also ranks |
| Change request / change order for web projects | **Free tool** | No web-specific tool exists; the one that ranks is on a staging subdomain |
| Credential / domain / hosting handover | Blog + checklist | Thin pool — and it maps exactly to the secrets-vault feature |

The last one deserves emphasis: it is the best-matched content gap to a feature Clienter actually
ships and competitors largely don't.

### 3.5 Competitors with no comparison page

Named repeatedly across the research — and, for the first two, **named by Google's own AI Overview on
the query Clienter ranks for in India**:

**Task Session, SuiteDash**, then Teamwork, Basecamp, ManyRequests, Assembly (formerly Copilot),
Productive.io, ActiveCollab, Flowlu, Agency Handy, Service Provider Pro, BugHerd, Content Snare.

Writing these was deliberately **not** done in this pass: every existing comparison page carries
honest, dated competitor facts, and competitor pricing cannot be invented. Each new page needs its
facts read off the competitor's live pricing page first. Recommended first five: **Task Session,
SuiteDash, Teamwork, Basecamp, ManyRequests.**

---

## 4. What needs a human

Ordered by impact. Nothing here can be done from this repo.

### 4.1 Set up Google Search Console — still the #1 blocker

Unchanged from October, and it is now the only thing standing between this site and knowing whether it
ranks outside India. `src/app/layout.tsx` line 102 has the commented slot ready.

Until it exists there is no answer to: how many of the 413 URLs are indexed, which queries actually
bring traffic, what position they hold **by country**, and whether the US-locale invisibility in §0 is
real or an artefact of one search API.

Also register **Bing Webmaster Tools** — it now has an AI Performance report in public preview, and
Bing is one of the providers grounding ChatGPT's search answers.

### 4.2 Third-party presence — the biggest lever, and entirely off-site

Per §3.2, this is what gets a brand *recommended* rather than merely cited. It needs decisions and
accounts, so none of it was done:

**Three missing assets block roughly ten destinations at once.** This is the highest-leverage
non-writing work available, and it has been outstanding since October:

- **Product screenshots** (4–6 at 1280×800+, fictional client names — a real client's name in a
  screenshot is a privacy incident). Blocks Product Hunt, G2, Capterra, AlternativeTo, Google Play.
- **Square logo variants** (512 and 1024, transparent and solid). Blocks Play, every social profile,
  most directories. Google's Organization docs also require `logo` to be at least 112×112.
- **A publishable postal address.** Blocks LinkedIn Company, Crunchbase, a Play organisation
  account, and Startup India. `src/lib/site.ts` already carries a TODO noting Razorpay wants one
  published for live payments, so this is owed twice over.

Then, verified absent and ordered by entity value:

1. **A LinkedIn *company* page** — `linkedin.com/company/clienter` returns 404. Free, and it is the
   single cleanest way to create an organisation entity distinct from the founder's `/in/` profile.
   This is the natural first target for the empty `Organization.sameAs`.
2. **Claim the WebCatalog listing.** It is live, auto-scraped, unclaimed, carries a "not affiliated
   with Clienter" disclaimer, and has a "Verify ownership" prompt. It is currently the brand's only
   third-party page.
   - ⚠️ **Correction:** an earlier draft of this document recommended claiming the Software Advice
     listing too. **That listing appears to belong to `clienter.ai`, not to this product** — the US
     AI Overview cites it under "Clienter AI", and its feature list is filed under "AI Agents for
     Customer Support", which matches the other company. **Check whose it is before touching it.**
     If it is theirs, the action is the opposite: get a listing of your own.
3. **G2 and Capterra**, then real reviews from real customers. Note that `capterra.in` already lists
   **Clienta, Cliently, Clientlo and Klientele** — four near-name competitors — and not Clienter.
   Being absent there is actively costly.
4. **Ship the existing APK to Google Play.** `play.google.com/store/apps/details?id=com.clienter.app`
   returns 404: v1.4.3 is sideload-only. A Play listing is a first-party Google surface that creates
   a verified app entity.
5. **Crunchbase, Product Hunt, SaaSHub, AlternativeTo** — all free, all absent.
6. Get into *other people's* roundups. The stale 2022 Shopify Partners piece and the 2023 Millo list
   that currently rank are the targets worth pitching.

*Not worth chasing yet:* **Wikidata**, whose notability policy requires an entity described by
"serious and publicly available references" — a SaaS with no press coverage fails it. And **Google
Business Profile**, which requires a location customers can visit.

### 4.3 The `clienter.ai` brand collision — decide how to handle it

**Clienter Technologies Pvt Ltd** (`clienter.ai`) is an India-registered company using the same brand
name, selling an AI operations platform to service firms — *including agencies*. Same name, same
country, overlapping buyer. It ranks directly below Clienter for `clienter`, and Google already
disambiguates the two in its AI Overview for that query.

The mitigating fact: **`clienter.ai` is also invisible.** Neither party owns the name yet. But a
company with "Technologies Pvt Ltd" behind it wins a LinkedIn / Crunchbase / corporate-registry
entity race by default if nobody contests it, so there is a clock on this.

Options in increasing cost: strengthen entity signals and get the profiles in §4.2 created first;
consistently use a qualified brand phrase off-site; or treat it as a trademark matter. **This is a
founder decision, not an SEO one** — but it should be a conscious one.

### 4.3a The `.co.in` domain, and the gTLD already in hand

Verified against Google's current multi-regional documentation (last updated 7 December 2026):

- ccTLDs *"provide a **strong signal** … that your site is explicitly intended for a certain
  country."*
- Google treats a country-code TLD as generic only if it is on a published exception list:
  `.ad .ai .as .bz .cc .cd .co .dj .fm .io .la .me .ms .nu .sc .sr .su .tv .tk .ws`. **`.in` is not
  on it.** (The `.co` on that list is Colombia's TLD — it does not cover `.co.in`.)
- **The Search Console International Targeting report was deprecated on 24 August 2022**, confirmed
  in Google's own documentation changelog. John Mueller, August 2024: *"The geotargeting setting no
  longer exists in Search Console, so there's nothing that you can or need to change there."*
  - To be precise about the strength of this: **current Google documentation does not say a ccTLD's
    country association "cannot be overridden."** What is verified is narrower and sufficient — the
    only mechanism that used to override it no longer exists, and the current docs list "can only
    target a single country" as a con of country-specific domains. Treat the strong form as
    unverified; treat the practical effect as real.
- Google has **never** published that a ccTLD cannot rank abroad — only that country targeting comes
  *"at the expense of results in other locales."* Its practical advice when the target market differs
  from the ccTLD is to *"consider using a generic top level domain like a .com."*

**`clienter.app` — a gTLD — resolves and redirects (308) toward `www.clienter.app`.** It is not
referenced anywhere in this repo, so **whether it is actually owned by Clienter is unconfirmed from
here — check the registrar account.** If it is, the option Google describes is already in hand.

**This is flagged, not recommended.** A domain migration would reset the accumulated signals of a
413-page site that currently ranks #1 in India for its flagship commercial term, and that is a
serious thing to risk. But the owner should make that call knowingly rather than discover the constraint later.
The honest sequencing: set up Search Console first, find out whether non-India traffic is actually
being suppressed, and only then decide. Do not migrate on a hypothesis.

### 4.4 `Organization.sameAs` is now empty on purpose

It needs brand-owned URLs: a Clienter LinkedIn **company** page, a Clienter X account, Crunchbase, a
claimed G2 or Capterra listing. None appear to exist. Create them, then fill the TODO in
`src/lib/structured-data.ts`. Do not re-add the founder's personal profiles there.

### 4.5 Smaller, still worth doing

- **Verify Vercel edge protection isn't blocking `OAI-SearchBot`** (§3.3).
- **Deploy, then run `node scripts/indexnow-submit.mjs --send` once.** It refuses to run before the
  key file is live.
- **Measure field Core Web Vitals**, INP on the homepage especially. Not measurable from here.
- **Glossary cross-linking from body copy** — still the cheapest internal-linking win available, and
  still not done since October.
- **`aggregateRating` remains deliberately absent.** Add it only when there are real, verifiable
  reviews. Never before.

---

## 5. Honest limits of this audit

- **No ranking is promised, and none can be.** The site already holds #1 for its brand term and its
  flagship commercial term; that is the result of the existing strategy, not of anything in this pass.
  The fixes here remove defects and extend reach — they do not manufacture positions.
- **Positions were read from one browser with `&pws=0` and an explicit `&gl=`, not from inside each
  country and not from a rank tracker.** `gl` approximates a country; it is not the same thing. An
  earlier draft of this document got this wrong in the other direction — see the correction in §0 —
  so treat every position here as indicative, and settle it with Search Console (§4.1).
- **No search volumes, no difficulty scores, no DA/DR figures appear anywhere in this document**,
  because no tool in this environment can measure them. Every priority is a judgement from SERP
  composition and intent, and is labelled as such.
- **The vendor-published AI-citation studies cited in §3.2 are correlational**, and in G2's case
  published by G2 about G2. They are directionally useful, not proof.
- **Nothing was submitted, created, contacted or deployed.** No account was made, no directory
  submission sent, no form filled.
