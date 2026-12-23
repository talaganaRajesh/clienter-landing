import type { TemplateConfig } from './templates/_type'

export type { TemplateConfig }

const LEGAL_DISCLAIMER =
  'This is a plain-language starting template, not legal advice. Adapt it to your situation and, for high-value or unusual work, have a qualified professional review it under your local law before you rely on it.'

export const TEMPLATES: TemplateConfig[] = [
  {
    slug: 'freelance-contract-template',
    path: '/templates/freelance-contract-template',
    title: 'Freelance Contract Template',
    tagline: 'A plain-language agreement for website and software work.',
    metaTitle: 'Freelance Contract Template for Web Projects',
    metaDescription:
      'Free web design and development contract template for freelancers and studios: scope, revisions, client content, payment and IP. Copy it, no signup.',
    keywords: ['freelance contract template', 'web design contract template', 'web development contract template'],
    eyebrow: 'Contract template',
    h1: 'Freelance contract template',
    h1Highlight: 'for web projects',
    subheading:
      'A readable agreement for website and software projects, covering what disputes actually turn on: scope, payment, client content, sign-off, warranty and who owns the work.',
    intro: [
      'Most freelance problems — unpaid invoices, endless revisions, arguments over ownership — happen because nothing was written down. A simple contract fixes the important terms in advance so both sides know where they stand.',
      'This template is deliberately plain-language: no jargon, just the clauses that matter. It adds the terms general freelance contracts tend to leave out and website projects need, such as a deadline for client content, written acceptance, a warranty period and a way to pause a stalled build. Copy it, replace the bracketed placeholders, and delete any clause that does not apply.',
    ],
    templateTitle: 'Freelance Service Agreement',
    templateBody: `FREELANCE SERVICE AGREEMENT

This Agreement is made on [DATE] between:
  Freelancer: [YOUR NAME / BUSINESS], [ADDRESS] ("Freelancer")
  Client: [CLIENT NAME], [ADDRESS] ("Client")

1. SERVICES
The Freelancer will provide the following services:
  [DESCRIBE THE WORK. Be specific and countable, e.g. "design and development of 5 page templates and 12 populated pages on WordPress"].
Supported browsers and devices: [LIST].
Not included: [e.g. copywriting, photography, SEO campaigns, translation, ongoing maintenance].
Anything not listed as included is outside this Agreement and is quoted separately.

2. FEES & PAYMENT
Total fee: [CURRENCY][AMOUNT].
Payment schedule: [e.g. 40% before work starts, 30% on design approval, 30% before launch].
Invoices are due within [7/15/30] days. The Freelancer may pause work while an invoice is overdue.

3. REVISIONS
The fee includes [NUMBER] rounds of revisions per stage. A round is one consolidated list of feedback. Further rounds or new scope are billed at [CURRENCY][RATE] per hour or by a separate quote.

4. CLIENT CONTENT AND ACCESS
The Client will supply all text, images, brand files, logins and approvals by [DATE], and confirms it has the right to use the material it supplies. The Client's contact and decision-maker is [NAME].

5. TIMELINE
Estimated delivery: [TIMEFRAME] from receipt of the first payment and the items in clause 4. If content, access or feedback is late, the delivery dates move by at least the length of the delay.

6. ACCEPTANCE
At the end of each stage the Freelancer will ask for approval in writing. The Client will approve, or list what does not match the agreed scope, within [5] working days. If there is no reply after a written reminder and a further [5] working days, the stage is treated as approved.

7. CHANGES
Any change to approved work or to the scope is agreed in writing, with its cost and effect on the timeline, before it is started.

8. PAUSE AND RESTART
If the project cannot continue for [30] days because of outstanding content, access, approval or payment from the Client, the Freelancer may put it on hold by written notice and invoice for work completed. Restarting is subject to availability and a restart fee of [CURRENCY][AMOUNT].

9. THIRD-PARTY COSTS AND HOSTING
Domain, hosting, themes, plugins, fonts, stock images and other third-party services are [paid by the Client directly / listed here: ____]. They are supplied under their own terms, and the Freelancer is not responsible for changes to them or for their availability.

10. INTELLECTUAL PROPERTY
On receipt of full payment, ownership of the final deliverables created for this project transfers to the Client. The Freelancer keeps ownership of pre-existing code, tools and components, and gives the Client a permanent licence to use them in this project. Third-party and open-source items keep their own licences. The Freelancer may display the work in a portfolio unless agreed otherwise in writing.

11. WARRANTY
For [30] days after launch, the Freelancer will correct defects in the work supplied at no charge. A defect is a failure to work as described in the agreed scope. Not covered: new features, content edits, changes made by others, and updates to third-party software. Later support is available at [RATE] or under a maintenance plan.

12. CONFIDENTIALITY
Each party will keep the other's confidential information private and use it only for this project.

13. INDEPENDENT CONTRACTOR
The Freelancer works as an independent contractor, not as an employee, and is responsible for their own taxes, equipment and working hours.

14. TERMINATION
Either party may end this Agreement with [NUMBER] days' written notice. The Client pays for all work completed up to the termination date.

15. LIMITATION OF LIABILITY
As far as the law allows, each party's total liability under this Agreement is limited to the total fee, and neither party is liable for indirect losses such as lost profit. Nothing in this Agreement limits liability that cannot legally be limited.

16. GOVERNING LAW
This Agreement is governed by the laws of [COUNTRY / STATE], and the courts of [CITY] have jurisdiction. It replaces earlier discussions, and changes to it must be in writing.

Signed:
Freelancer: __________________________  Date: __________
Client:     __________________________  Date: __________`,
    howToUse: [
      'Copy the template and paste it into your document editor or email.',
      'Replace every [BRACKETED] placeholder with your specific details.',
      'Adjust the payment schedule, revisions, warranty and notice periods to match what you agreed.',
      'Read clauses 4, 6 and 8 aloud with the client at kickoff. Content, approval and pause terms work best when nobody is surprised by them.',
      'Both parties sign (a typed name in an email, or an e-signature, is often enough for smaller jobs).',
    ],
    tips: [
      'Always take an advance for larger projects — it filters out non-serious clients.',
      'Cap revisions explicitly so “one more change” doesn’t become unlimited free work.',
      'Keep the IP-transfers-on-payment clause — it protects you until you’re actually paid.',
      'Keep the limitation of liability and independent contractor clauses under review: the rules on both differ between countries.',
      'For high-value or unusual work, have a professional review it first.',
    ],
    faqHeading: 'Freelance contract FAQs',
    faqs: [
      { q: 'Is a freelance contract legally binding?', a: 'In most jurisdictions a signed agreement between two competent parties for a lawful purpose can be binding, but the specifics differ by country and this template does not know where you are. Fill in the governing-law field with your own country or state. It is a plain-language starting point, not legal advice — for significant work, have a professional adapt it to your situation and local law.' },
      { q: 'What should a web design contract include that a general one does not?', a: 'A date by which the client supplies content and access, written acceptance at each stage, a warranty period with exclusions, who pays for hosting, plugins and fonts, and what happens if the project stalls. Those are the points website projects tend to argue about, and this template covers each one.' },
      { q: 'Do I need a contract for small jobs?', a: 'Even a short written agreement or an email confirming scope, price, revisions, and payment terms is far safer than nothing. Most disputes come from things never being written down.' },
      { q: 'Can I use an e-signature?', a: 'Yes — for most freelance work an e-signature or even a typed confirmation in email is practical. Clienter lets clients accept and e-sign agreements in their portal.' },
    ],
    related: [
      { href: '/tools/contract-template-generator', label: 'Contract Generator', desc: 'Auto-fill this contract with your details.' },
      { href: '/templates/scope-of-work-template', label: 'Scope of Work Template', desc: 'Define exactly what’s included.' },
      { href: '/blog/web-development-contract-essentials', label: 'What each clause does', desc: 'The reasoning behind a web development contract.' },
      { href: '/glossary/e-signature', label: 'E-signature', desc: 'How digital signing works.' },
    ],
    ctaTitle: 'Send contracts clients can e-sign',
    ctaSubtitle: 'Clienter handles proposals, e-signatures, and invoices in one place. Start free.',
    disclaimer: LEGAL_DISCLAIMER,
  },

  {
    slug: 'project-proposal-template',
    path: '/templates/project-proposal-template',
    title: 'Project Proposal Template',
    tagline: 'A proposal structure that leads with the client’s goal.',
    metaTitle: 'Free Project Proposal Template for Freelancers',
    metaDescription:
      'A free project proposal template for freelancers. Copy the structure, fill in the goal, scope, timeline, and price, and send a proposal that gets accepted.',
    keywords: ['project proposal template', 'freelance proposal template', 'proposal example'],
    eyebrow: 'Proposal template',
    h1: 'Project proposal',
    h1Highlight: 'template',
    subheading:
      'The proposals that win aren’t the longest — they’re the clearest. This structure leads with the client’s goal and ends with an easy yes.',
    intro: [
      'A proposal is your pitch in writing. The ones that get accepted show you understand the client’s problem, lay out exactly what you’ll deliver and when, state the price plainly, and make the next step obvious.',
      'This template follows that proven order. Fill each section, keep the scope specific, and you’ll send something that reads like you’ve done this many times before.',
    ],
    templateTitle: 'Project Proposal',
    templateBody: `PROJECT PROPOSAL
[PROJECT TITLE]

Prepared for: [CLIENT NAME]
Prepared by: [YOUR NAME / BUSINESS]
Date: [DATE]

1. UNDERSTANDING
[In 2–3 sentences, show you understand the client's goal and why this project matters to them. Mirror their own words.]

2. SCOPE OF WORK
What you'll deliver:
  • [Deliverable 1]
  • [Deliverable 2]
  • [Deliverable 3]
Not included: [state what's out of scope to prevent creep].

3. TIMELINE
[Milestone 1] — [date/week]
[Milestone 2] — [date/week]
Final delivery — [date/week], from receipt of advance and materials.

4. INVESTMENT
Total: [CURRENCY][AMOUNT]
Payment terms: [e.g. 50% advance, 50% on delivery].

5. WHY ME
[2–3 lines: relevant experience or results, kept short and specific.]

6. NEXT STEP
Approve this proposal to get started. Questions? Just reply and we'll sort them out.`,
    howToUse: [
      'Copy the template and fill in each section for your client.',
      'Rewrite the Understanding section in the client’s own language — it’s the part that wins trust.',
      'List scope as specific deliverables, and state what’s NOT included.',
      'Send it, then follow up if you don’t hear back within a few days.',
    ],
    tips: [
      'Keep it to one or two pages — clarity beats length.',
      'Always include the price; hiding it makes clients hesitate.',
      'State what’s out of scope to prevent scope creep later.',
      'End with a single, easy next step.',
    ],
    faqHeading: 'Proposal template FAQs',
    faqs: [
      { q: 'How long should a proposal be?', a: 'One to two pages is plenty for most freelance work. Cover understanding, scope, timeline, price, and the next step — then stop.' },
      { q: 'Should the proposal include the price?', a: 'Yes. Stating the investment and payment terms clearly makes the decision easy; hiding the price creates hesitation.' },
      { q: 'What’s the difference between a proposal and a quote?', a: 'A quote is mostly a price; a proposal sells the whole approach — the problem, the plan, the timeline, and the price together.' },
    ],
    related: [
      { href: '/tools/proposal-template-generator', label: 'Proposal Generator', desc: 'Auto-fill this proposal.' },
      { href: '/templates/quotation-template', label: 'Quotation Template', desc: 'Just need a price? Use a quote.' },
      { href: '/glossary/proposal', label: 'Proposal', desc: 'Proposal explained.' },
    ],
    ctaTitle: 'Turn a yes into a signed deal',
    ctaSubtitle: 'Clienter sends proposals clients accept and e-sign in their portal. Start free.',
  },

  {
    slug: 'client-onboarding-checklist',
    path: '/templates/client-onboarding-checklist',
    title: 'Client Onboarding Checklist',
    tagline: 'Everything to collect and confirm before a project starts.',
    metaTitle: 'Free Client Onboarding Checklist for Freelancers',
    metaDescription:
      'A free client onboarding checklist for freelancers and agencies. Copy the steps to collect details, set expectations and start every project well.',
    keywords: ['client onboarding checklist', 'freelance onboarding', 'onboarding new clients'],
    eyebrow: 'Onboarding checklist',
    h1: 'Client onboarding',
    h1Highlight: 'checklist',
    subheading:
      'A smooth start sets the tone for the whole project. This checklist makes sure nothing important is missed before you begin the work.',
    intro: [
      'The first week with a new client decides how the rest of the project feels. A structured onboarding collects everything you need, sets expectations, and makes you look organised and professional from day one.',
      'Copy this checklist and work through it for every new client. It prevents the mid-project scramble for logins, brand files, or “wait, who approves this?”',
    ],
    templateTitle: 'New Client Onboarding Checklist',
    templateBody: `NEW CLIENT ONBOARDING CHECKLIST

BEFORE YOU START
  [ ] Signed agreement / accepted proposal
  [ ] Advance payment received
  [ ] Kickoff call scheduled

COLLECT FROM THE CLIENT
  [ ] Main point of contact + who approves work
  [ ] Project goals and success criteria
  [ ] Brand assets (logo, colours, fonts, guidelines)
  [ ] Required logins / access (with a secure method)
  [ ] Content, copy, images, or data you need
  [ ] Deadlines and any fixed dates

CONFIRM & SET EXPECTATIONS
  [ ] Scope and deliverables (and what's out of scope)
  [ ] Number of revision rounds
  [ ] How and how often you'll communicate
  [ ] Feedback turnaround the client will commit to
  [ ] Payment schedule and invoice dates

SET UP YOUR SIDE
  [ ] Create the client + project in your system
  [ ] Create the project board / tasks
  [ ] Add the client to their portal (if you use one)
  [ ] Diarise milestones and the first check-in

FIRST WEEK
  [ ] Send a welcome note with next steps
  [ ] Confirm you have everything to begin
  [ ] Deliver a small early win if possible`,
    howToUse: [
      'Copy the checklist and keep a master copy you reuse for every client.',
      'Work top to bottom before any real work begins.',
      'Send the “collect from the client” items as a single clear request, not scattered messages.',
      'Tick off expectations together on the kickoff call so nothing is assumed.',
    ],
    tips: [
      'Get the advance and agreement before collecting access — it confirms commitment.',
      'Ask for a feedback turnaround commitment; slow client feedback is the top cause of delays.',
      'Deliver one small early win to build confidence.',
      'Never share passwords in plain email — use a secure method.',
    ],
    faqHeading: 'Onboarding FAQs',
    faqs: [
      { q: 'Why does client onboarding matter?', a: 'A structured start collects everything you need, sets clear expectations, and makes you look professional — which prevents most mid-project confusion and scope arguments.' },
      { q: 'What should I collect before starting?', a: 'The signed agreement, advance, main contact and approver, goals, brand assets, required access, content, and deadlines. This checklist lists them all.' },
      { q: 'How do I set expectations without seeming difficult?', a: 'Frame it as making the project run smoothly for them: confirm scope, revisions, communication, and feedback turnaround on the kickoff call. Clients appreciate the clarity.' },
    ],
    related: [
      { href: '/glossary/onboarding', label: 'Onboarding', desc: 'What onboarding means.' },
      { href: '/glossary/intake-form', label: 'Intake form', desc: 'Collect client details in one form.' },
      { href: '/features/client-management', label: 'Client Management', desc: 'Keep every client’s details in one profile.' },
    ],
    ctaTitle: 'Onboard clients without the chaos',
    ctaSubtitle: 'Clienter uses intake forms and a client portal to start projects cleanly. Start free.',
  },

  {
    slug: 'scope-of-work-template',
    path: '/templates/scope-of-work-template',
    title: 'Scope of Work Template',
    tagline: 'Define exactly what’s in — and out of — a project.',
    metaTitle: 'Free Scope of Work (SOW) Template for Freelancers',
    metaDescription:
      'A free scope of work template for freelancers. Copy the SOW structure to define deliverables, timeline, and exclusions — and prevent scope creep.',
    keywords: ['scope of work template', 'sow template', 'statement of work template'],
    eyebrow: 'Scope of work',
    h1: 'Scope of work',
    h1Highlight: 'template',
    subheading:
      'Scope creep starts where the scope is vague. This template pins down exactly what you’ll deliver, by when, and what falls outside the price.',
    intro: [
      'A scope of work (SOW) turns a fuzzy “build me a website” into a precise list of what’s included, what isn’t, and what happens when the client wants more. It’s the single best defence against scope creep.',
      'Attach an SOW to your contract or proposal for every project. When a client asks for something outside it, you have a clear, unemotional reference point — and a reason to raise a change order.',
    ],
    templateTitle: 'Scope of Work',
    templateBody: `SCOPE OF WORK

Project: [PROJECT NAME]
Client: [CLIENT NAME]
Freelancer: [YOUR NAME]
Date: [DATE]

1. OBJECTIVE
[One or two sentences on what this project is meant to achieve.]

2. DELIVERABLES
  • [Deliverable 1 — specific, e.g. "Homepage + 4 inner pages, responsive"]
  • [Deliverable 2]
  • [Deliverable 3]

3. OUT OF SCOPE
The following are NOT included and will be quoted separately if needed:
  • [e.g. Copywriting]
  • [e.g. Ongoing maintenance]
  • [e.g. Additional pages beyond those listed]

4. TIMELINE & MILESTONES
  • [Milestone 1] — [date]
  • [Milestone 2] — [date]
  • Final delivery — [date]

5. CLIENT RESPONSIBILITIES
  • Provide [content/assets/access] by [date]
  • Give consolidated feedback within [X] working days

6. REVISIONS
Included: [NUMBER] rounds. Beyond this, changes are handled as a change order at [CURRENCY][RATE].

7. CHANGES
Any change to this scope will be agreed in writing, with any impact on price and timeline stated before work continues.`,
    howToUse: [
      'Copy the template and complete each section for the specific project.',
      'Be concrete in Deliverables — quantities, page counts, formats.',
      'Fill the Out of Scope section honestly; it’s the most valuable part.',
      'Attach it to your contract or proposal and have the client acknowledge it.',
    ],
    tips: [
      'The Out of Scope section prevents more disputes than any other clause — don’t skip it.',
      'Tie deliverables to numbers (pages, rounds, formats) so “done” is unambiguous.',
      'State client responsibilities and feedback turnaround — their delays shouldn’t become your fault.',
      'Route every new request through the Changes clause.',
    ],
    faqHeading: 'Scope of work FAQs',
    faqs: [
      { q: 'What is a scope of work?', a: 'A scope of work (SOW) is a document that defines exactly what a project includes — deliverables, timeline, exclusions, and how changes are handled. It’s the main tool against scope creep.' },
      { q: 'Is an SOW the same as a statement of work?', a: 'The terms are often used interchangeably. Both describe the deliverables, timeline, and terms of a specific piece of work; larger contracts sometimes attach an SOW under a broader master agreement.' },
      { q: 'How does an SOW stop scope creep?', a: 'By listing what’s included and explicitly what isn’t, plus a changes clause, it gives you a clear reference to point to when a client asks for extra work — turning an awkward conversation into a simple change order.' },
    ],
    related: [
      { href: '/glossary/scope-of-work', label: 'Scope of work', desc: 'The concept explained.' },
      { href: '/glossary/change-order', label: 'Change order', desc: 'How to charge for extra work.' },
      { href: '/templates/freelance-contract-template', label: 'Contract Template', desc: 'Pair the SOW with a contract.' },
      { href: '/templates/website-change-request-form', label: 'Change Request Form', desc: 'Price anything outside the scope.' },
    ],
    ctaTitle: 'Keep scope under control',
    ctaSubtitle: 'Clienter ties scope and budgets to every project. Start free.',
  },

  {
    slug: 'nda-template-freelancers',
    path: '/templates/nda-template-freelancers',
    title: 'NDA Template for Freelancers',
    tagline: 'A simple mutual confidentiality agreement.',
    metaTitle: 'Free NDA Template for Freelancers',
    metaDescription:
      'A free, plain-language NDA template for freelancers. Copy the mutual agreement to protect sensitive information before a project. Not legal advice.',
    keywords: ['nda template freelancers', 'nda template india', 'confidentiality agreement freelance'],
    eyebrow: 'NDA template',
    h1: 'NDA',
    h1Highlight: 'template',
    subheading:
      'When a project involves sensitive information, a short mutual NDA sets the ground rules for keeping it private — before you share anything.',
    intro: [
      'A non-disclosure agreement (NDA) is a promise to keep shared information confidential. Freelancers meet them when a client shares business plans, data, or unreleased products — and sometimes you’ll want one to protect your own methods too.',
      'This is a simple mutual NDA, meaning both sides protect each other’s confidential information. Copy it, fill in the details, and use it before sensitive information changes hands.',
    ],
    templateTitle: 'Mutual Non-Disclosure Agreement',
    templateBody: `MUTUAL NON-DISCLOSURE AGREEMENT

This Agreement is made on [DATE] between:
  [PARTY A NAME], [ADDRESS]
  [PARTY B NAME], [ADDRESS]
(each a "Party").

1. PURPOSE
The Parties wish to share confidential information to explore or carry out [DESCRIBE PURPOSE, e.g. "a website development project"].

2. CONFIDENTIAL INFORMATION
"Confidential Information" means any non-public information shared by one Party with the other, whether written, verbal, or electronic, that is marked or would reasonably be understood to be confidential.

3. OBLIGATIONS
Each Party will:
  • Keep the other's Confidential Information private;
  • Use it only for the Purpose above;
  • Not disclose it to any third party without written consent.

4. EXCLUSIONS
Confidential Information does not include information that is public, already known, independently developed, or required to be disclosed by law.

5. TERM
These obligations apply during the project and for [NUMBER] years after it ends.

6. NO LICENCE
Sharing information grants no ownership or licence beyond the Purpose.

7. GOVERNING LAW
This Agreement is governed by the laws of [COUNTRY / STATE], and the courts of [CITY] have jurisdiction.

Signed:
Party A: __________________________  Date: __________
Party B: __________________________  Date: __________`,
    howToUse: [
      'Copy the NDA and fill in both parties’ details and the purpose.',
      'Set a sensible term (often 1–3 years after the project).',
      'Both parties sign before any confidential information is shared.',
      'Keep a signed copy on file.',
    ],
    tips: [
      'A mutual NDA is usually fairer and easier to agree than a one-sided one.',
      'Keep the “Purpose” specific so the NDA isn’t overly broad.',
      'Don’t rely on an NDA for high-stakes matters without professional review.',
      'An NDA protects information — use a contract for the work itself.',
    ],
    faqHeading: 'NDA FAQs',
    faqs: [
      { q: 'When do freelancers need an NDA?', a: 'When a project involves sensitive information — business plans, data, unreleased products — or when you want to protect your own methods. For many small projects the confidentiality clause in your contract is enough.' },
      { q: 'Is a mutual NDA better than a one-way one?', a: 'A mutual NDA protects both sides and is usually quicker to agree, since neither party is asked to take on all the obligation. This template is mutual.' },
      { q: 'Is this NDA legally valid?', a: 'A properly completed, signed NDA can be enforceable, but this is a plain-language template, not legal advice. For high-stakes situations, have a professional review it under your local law.' },
    ],
    related: [
      { href: '/glossary/nda', label: 'NDA', desc: 'What an NDA is and isn’t.' },
      { href: '/glossary/msa', label: 'MSA', desc: 'Master service agreements explained.' },
      { href: '/templates/freelance-contract-template', label: 'Contract Template', desc: 'The agreement for the actual work.' },
    ],
    ctaTitle: 'Handle documents like a pro',
    ctaSubtitle: 'Clienter manages proposals, agreements, and e-signatures. Start free.',
    disclaimer: LEGAL_DISCLAIMER,
  },

  {
    slug: 'invoice-template-india',
    path: '/templates/invoice-template-india',
    title: 'Invoice Template (India)',
    tagline: 'A clean invoice layout with all the fields you need.',
    metaTitle: 'Free Invoice Template India — Copy & Use',
    metaDescription:
      'A free invoice template for India with every field you need, including GST. Copy the layout, fill in your details, or use the free generator for a PDF.',
    keywords: ['invoice template india', 'invoice format india', 'freelance invoice template'],
    eyebrow: 'Invoice template',
    h1: 'Invoice template',
    h1Highlight: 'India',
    subheading:
      'A complete invoice layout with every field an Indian freelance invoice needs — copy it, or use the free generator for a branded PDF.',
    intro: [
      'A professional invoice gets you paid faster and keeps your records clean. This template lays out all the fields a valid Indian invoice needs — your and the client’s details, a unique number, itemised work, and GST if you’re registered.',
      'Copy the layout below to build an invoice in any editor, or use the free invoice generator to produce a branded PDF in seconds.',
    ],
    templateTitle: 'Invoice (India)',
    templateBody: `INVOICE

FROM
[YOUR NAME / BUSINESS]
[ADDRESS]
GSTIN: [YOUR GSTIN — if registered]
PAN: [YOUR PAN]

BILL TO
[CLIENT NAME]
[CLIENT ADDRESS]
GSTIN: [CLIENT GSTIN — if applicable]

Invoice No: [INV/2026-27/001]
Invoice Date: [DATE]
Due Date: [DATE]

------------------------------------------------------------
Description                         Qty     Rate      Amount
------------------------------------------------------------
[Service / item 1]                  [1]    ₹[____]   ₹[____]
[Service / item 2]                  [1]    ₹[____]   ₹[____]
------------------------------------------------------------
                                        Subtotal:   ₹[____]
                                  CGST @ [9]%:   ₹[____]
                                  SGST @ [9]%:   ₹[____]
                        (or IGST @ [18]% if inter-state)
------------------------------------------------------------
                                        TOTAL:   ₹[____]

Amount in words: [Rupees ______ only]

PAYMENT DETAILS
UPI: [your-upi@bank]   |   Bank: [A/C no, IFSC, bank name]

Notes: [Payment due within X days. Thank you for your business.]`,
    howToUse: [
      'Copy the layout into your editor, or use the free invoice generator for a PDF.',
      'Fill in your details, the client’s, and a unique consecutive invoice number.',
      'Add your line items; if GST-registered, apply CGST/SGST (same state) or IGST (inter-state).',
      'Include UPI and bank details so paying is effortless.',
    ],
    tips: [
      'Use a consecutive, unique invoice number — GST rules require no gaps.',
      'Send the invoice promptly; the clock on payment only starts once it’s sent.',
      'State a clear due date and payment method to get paid faster.',
      'If you’re not GST-registered, simply omit the GST lines.',
    ],
    faqHeading: 'Invoice template FAQs',
    faqs: [
      { q: 'What must an Indian invoice include?', a: 'Your details (and GSTIN if registered), the client’s details, a unique consecutive invoice number, date, itemised work, the amount, and GST if applicable. This template includes all of them.' },
      { q: 'Do I need GST on my invoice?', a: 'Only if you’re registered for GST. If you are, show CGST/SGST for same-state supply or IGST for inter-state. If you’re not registered, omit the GST lines.' },
      { q: 'How do I get a PDF invoice?', a: 'Use the free invoice generator to produce a branded PDF in seconds, or use Clienter to raise GST-compliant invoices automatically from your projects.' },
    ],
    related: [
      { href: '/invoice', label: 'Invoice Generator', desc: 'Make a branded invoice PDF.' },
      { href: '/tools/gst-invoice-generator', label: 'GST Invoice Generator', desc: 'Build a GST invoice draft.' },
      { href: '/tools/invoice-number-generator', label: 'Invoice Number Generator', desc: 'Set up a numbering scheme.' },
    ],
    ctaTitle: 'Automate your invoicing',
    ctaSubtitle: 'Clienter raises GST-compliant invoices and tracks payments. Start free.',
  },

  {
    slug: 'quotation-template',
    path: '/templates/quotation-template',
    title: 'Quotation Template',
    tagline: 'A clean quote layout to price work before it starts.',
    metaTitle: 'Free Quotation Template — Copy & Use',
    metaDescription:
      'A free quotation template for freelancers and agencies. Copy the quote layout, add your line items and terms, and send a professional quote in minutes.',
    keywords: ['quotation template', 'quotation format india', 'free quote template'],
    eyebrow: 'Quotation template',
    h1: 'Quotation',
    h1Highlight: 'template',
    subheading:
      'Price the work clearly before it begins. This quotation layout has everything a client needs to say yes with confidence.',
    intro: [
      'A quotation is your offer of price before the work starts. A clear quote builds trust and prevents disputes, because both sides agree on scope and cost up front.',
      'Copy this layout, add your line items and terms, and you have a professional quotation ready to send — no design software required.',
    ],
    templateTitle: 'Quotation',
    templateBody: `QUOTATION

FROM
[YOUR NAME / BUSINESS]
[CONTACT DETAILS]

TO
[CLIENT NAME]
[CLIENT DETAILS]

Quotation No: [QUO-2026-001]
Date: [DATE]
Valid until: [DATE]

------------------------------------------------------------
Description                              Amount
------------------------------------------------------------
[Item / service 1]                       [CURRENCY][____]
[Item / service 2]                       [CURRENCY][____]
[Item / service 3]                       [CURRENCY][____]
------------------------------------------------------------
                          Estimated total:   [CURRENCY][____]
                      ([TAX] extra, if applicable)

TERMS
  • [e.g. 50% advance to begin work]
  • [e.g. Timeline: 3 weeks from advance]
  • This quotation is valid until the date above.

This is a quotation, not a tax invoice.

To accept, reply to this quote or sign below.
Accepted by: __________________  Date: __________`,
    howToUse: [
      'Copy the layout and add your specific line items and prices.',
      'Keep descriptions specific so there’s no ambiguity later.',
      'Set a validity date so an old price doesn’t bind you.',
      'When accepted, convert the quote into an invoice rather than retyping it.',
    ],
    tips: [
      'Always set a “valid until” date — prices and availability change.',
      'Note whether tax is extra so the total isn’t misread.',
      'Be specific in descriptions: “5-page website” not “website work”.',
      'A quote isn’t a tax invoice — raise an invoice once work is agreed or done.',
    ],
    faqHeading: 'Quotation FAQs',
    faqs: [
      { q: 'What’s the difference between a quotation and an invoice?', a: 'A quotation is your offer of price before the work; an invoice requests payment after (or as) the work is done and carries GST if you’re registered. A quote is not a tax document.' },
      { q: 'Should a quotation show tax?', a: 'You can show the estimated tax for clarity, which helps a client comparing totals rather than net figures, but note on the document that it is charged on the final invoice. If you are not registered for sales tax — GST in India, VAT in the UK and EU — quote without it and say so.' },
      { q: 'How long should a quote stay valid?', a: 'Set a validity window — often 7–30 days — so a price you gave weeks ago doesn’t come back to bind you.' },
    ],
    related: [
      { href: '/tools/quotation-generator', label: 'Quotation Generator', desc: 'Auto-build a quote from your items.' },
      { href: '/templates/invoice-template-india', label: 'Invoice Template', desc: 'Convert an accepted quote to an invoice.' },
      { href: '/glossary/quotation', label: 'Quotation', desc: 'Quotation explained.' },
    ],
    ctaTitle: 'Quote, then get paid',
    ctaSubtitle: 'Clienter turns quotes into invoices without retyping. Start free.',
  },

  {
    slug: 'retainer-agreement-template',
    path: '/templates/retainer-agreement-template',
    title: 'Retainer Agreement Template',
    tagline: 'Lock in recurring work with a clear monthly agreement.',
    metaTitle: 'Free Retainer Agreement Template for Freelancers',
    metaDescription:
      'A free retainer agreement template for freelancers. Copy it to set monthly scope, fees, and hours — and turn one-off clients into predictable income.',
    keywords: ['retainer agreement template', 'freelance retainer agreement', 'monthly retainer contract'],
    eyebrow: 'Retainer agreement',
    h1: 'Retainer agreement',
    h1Highlight: 'template',
    subheading:
      'Turn a good client into recurring income. This retainer agreement sets the monthly scope, fee, and hours clearly — so a retainer stays predictable, not unlimited.',
    intro: [
      'A retainer gives you predictable monthly income in exchange for a set amount of work or availability. The key to a retainer that works is a clear agreement — otherwise it slowly expands until you’re working far more than you’re paid for.',
      'This template pins down what the client gets each month, what they pay, and what happens when they need more. Copy it, fill in the details, and convert your best clients to recurring work.',
    ],
    templateTitle: 'Retainer Agreement',
    templateBody: `RETAINER AGREEMENT

This Agreement is made on [DATE] between:
  Freelancer: [YOUR NAME / BUSINESS] ("Freelancer")
  Client: [CLIENT NAME] ("Client")

1. RETAINER SCOPE
Each month, the Freelancer will provide:
  • [e.g. Up to 20 hours of work] OR
  • [e.g. 4 blog posts + ongoing edits]
Work outside this scope is quoted and billed separately.

2. FEE
Monthly retainer: [CURRENCY][AMOUNT], payable in advance by the [1st] of each month.

3. TERM
This Agreement runs for [NUMBER] months from [START DATE], then continues month-to-month unless cancelled.

4. UNUSED HOURS / WORK
Unused hours [do / do not] roll over to the next month.

5. RESPONSE TIME
The Freelancer will respond to requests within [X business days] and prioritise the Client's work during the retainer.

6. CANCELLATION
Either party may cancel with [NUMBER] days' written notice. The final month is paid in full.

7. REVISIONS & EXTRA WORK
Anything beyond the monthly scope is agreed in writing and billed at [CURRENCY][RATE] before work begins.

8. GOVERNING LAW
This Agreement is governed by the laws of [COUNTRY / STATE], and the courts of [CITY] have jurisdiction.

Signed:
Freelancer: __________________________  Date: __________
Client:     __________________________  Date: __________`,
    howToUse: [
      'Copy the template and define the monthly scope precisely (hours or deliverables).',
      'Set the fee, payment date, and minimum term.',
      'Decide clearly whether unused hours roll over.',
      'Both parties sign; review the scope every few months as needs change.',
    ],
    tips: [
      'Cap the monthly scope in writing — it’s the main defence against retainer creep.',
      'Bill in advance; a retainer’s whole value is predictable, upfront income.',
      'State a response time so the client feels the priority they’re paying for.',
      'Revisit the retainer when a client consistently needs more — renegotiate rather than absorb.',
    ],
    faqHeading: 'Retainer agreement FAQs',
    faqs: [
      { q: 'How do I price a retainer?', a: 'Start from reserved hours × your rate, then apply a modest discount for the guaranteed income. The retainer calculator does this for you and shows the effective hourly rate.' },
      { q: 'What stops a retainer becoming unlimited work?', a: 'A written monthly scope cap, tracking delivery against it, and an extra-work clause that bills anything beyond the scope separately. This template includes all three.' },
      { q: 'Should retainers be paid in advance?', a: 'Yes — the point of a retainer is predictable, upfront income. Bill at the start of each month, before the work.' },
    ],
    related: [
      { href: '/tools/retainer-calculator', label: 'Retainer Calculator', desc: 'Price your monthly retainer.' },
      { href: '/glossary/retainer', label: 'Retainer', desc: 'How retainers work.' },
      { href: '/glossary/retainer-creep', label: 'Retainer creep', desc: 'How retainers expand — and how to stop it.' },
    ],
    ctaTitle: 'Run retainers without the creep',
    ctaSubtitle: 'Clienter tracks retainer projects and recurring invoices. Start free.',
    disclaimer: LEGAL_DISCLAIMER,
  },

  {
    slug: 'website-sign-off-form',
    path: '/templates/website-sign-off-form',
    title: 'Website Sign-Off Form',
    tagline: 'Get written approval of the exact version before you launch.',
    metaTitle: 'Free Website Sign-Off Form Template',
    metaDescription:
      'Copy a website sign-off form for client approval before launch: version reviewed, open items, approver, date, and when the warranty period starts to run.',
    keywords: ['website sign-off form template', 'website approval form', 'client sign off form'],
    eyebrow: 'Sign-off form',
    h1: 'Website sign-off form',
    h1Highlight: 'template',
    subheading:
      'One page that records what the client reviewed, who approved it, what is still open, and the date the warranty starts. Send it before launch, not after.',
    intro: [
      'A website sign-off form is a short written record that the client has reviewed a specific version of the site and approves it for launch. It replaces “looks good!” in a chat thread with something you can both point to later: this address, on this date, approved by this person, with these items still open.',
      'It protects both sides. You know the build is accepted, so the final invoice and the launch can go ahead. The client knows exactly what they are approving, what has been left for later, and how long you will fix defects for free.',
      'Use the full form before launch. For earlier stages, such as design or content, keep the first and last sections and delete the rest.',
    ],
    templateTitle: 'Website Sign-Off Form',
    templateBody: `WEBSITE SIGN-OFF FORM

Project:        [PROJECT NAME]
Client:         [CLIENT NAME]
Prepared by:    [YOUR NAME / BUSINESS]
Agreement ref:  [CONTRACT OR SCOPE, DATE]

1. WHAT WAS REVIEWED
Stage:              [ ] Design   [ ] Content   [ ] Full site before launch
Review address:     [STAGING URL OR FILE LINK]
Version / date:     [COMMIT, BACKUP NAME OR DATE OF THE BUILD REVIEWED]
Reviewed on:        [DEVICES AND BROWSERS THE CLIENT USED]

2. CLIENT CHECKS
Please tick each item you have checked.
  [ ] All pages listed in the scope are present
  [ ] Text, prices, names and contact details are correct
  [ ] Images are correct and we have the right to use them
  [ ] Each form was tested and the message arrived at the right address
  [ ] Menu, links and downloads work
  [ ] The site was viewed on a phone and on a computer
  [ ] Legal pages (privacy, terms, cookies) were supplied or approved by us
  [ ] Payments, bookings or logins were tested (if included)

3. DEFERRED ITEMS
These items are known, do not prevent launch, and will be handled as shown.
  Item                              Who          By when      Included / extra cost
  [e.g. Two team photos to come]    [Client]     [DATE]       [Included]
  [e.g. Second language version]    [Developer]  [To quote]   [Extra]
If there are none, write "None".

4. LAUNCH
Planned launch date and time:   [DATE, TIME, TIME ZONE]
Person approving DNS changes:   [NAME]
Contact during launch:          [NAME, PHONE]

5. WARRANTY AND CHANGES
Warranty starts on: [LAUNCH DATE, or 14 DAYS AFTER THIS SIGN-OFF, WHICHEVER IS EARLIER]
Warranty ends on:   [DATE]
During this period, defects in the work supplied are corrected at no charge.
New features, content edits and changes to approved work are handled
through a change request.

6. APPROVAL
I have reviewed the version named in section 1. Apart from the items in
section 3, I approve it [for launch / to move to the next stage].
I confirm I am authorised to approve this work for the client.

Name:       [APPROVER NAME]
Role:       [ROLE]
Signature:  __________________________
Date:       __________`,
    howToUse: [
      'Fill in the project, the review address and the exact version before you send it. An approval that does not say what was approved is worth very little.',
      'List the deferred items yourself. You already know them, and naming them first shows the client that nothing is being hidden.',
      'Send it to the one person named as approver in your agreement, with a date to return it by. Two or three working days is normally enough at this stage.',
      'When it comes back signed, save it with the project, take a backup of the approved version, then schedule the launch and raise the final invoice.',
      'After launch, reply with the actual warranty start and end dates.',
    ],
    tips: [
      'Get a sign-off at each stage, not only at the end. Design approved in writing before the build starts prevents the most expensive kind of change.',
      'Ask the client to test the forms themselves. They will notice if the message lands in the wrong inbox, and you will not.',
      'If several people have opinions, let them comment, but accept one signature.',
      'If the client finds a real defect during sign-off, fix it and send a new version number. Do not collect approval for something you know is broken.',
      'Work requested after sign-off goes on a change request form, even when you decide not to charge for it.',
    ],
    faqHeading: 'Website sign-off FAQs',
    faqs: [
      { q: 'Is an email approval enough?', a: 'Often, yes, if it says what is being approved. “Approved, please launch the version at staging.example.com from 14 March” is far more useful than a signature under a vague sentence. The form helps because it prompts for the version, the open items and the warranty dates that people forget to put in an email.' },
      { q: 'What if the client will not sign?', a: 'Ask what is stopping them. It is usually a specific worry, such as a missing page or a colleague who has not looked yet, and it can go in the deferred items. If your agreement says that a stage counts as approved after a set number of working days without feedback, remind them of the date politely before you rely on it.' },
      { q: 'Does sign-off start the warranty?', a: 'Only if you say so. This form uses the launch date or fourteen days after sign-off, whichever is earlier, so that a delayed launch does not extend your commitment for months. Change it to match your contract, since the two documents should agree.' },
      { q: 'Can the client ask for changes after sign-off?', a: 'Of course. Sign-off does not freeze the site; it sets the baseline. Anything that differs from the approved version is a change with its own cost and date, while anything that fails to match it is a defect and is yours to fix.' },
      { q: 'Who should sign for the client?', a: 'The person who is allowed to accept the work on behalf of the business, which is not always your day-to-day contact. Agree the name at kickoff and put it in the contract, so the end of the project does not turn into a search for a decision-maker.' },
    ],
    related: [
      { href: '/blog/website-launch-checklist', label: 'Website launch checklist', desc: 'What to run once the form is signed.' },
      { href: '/templates/website-change-request-form', label: 'Change request form', desc: 'For anything asked for after approval.' },
      { href: '/blog/website-warranty-period', label: 'Website warranty period', desc: 'How long to guarantee the work.' },
      { href: '/features/contracts', label: 'Contracts & e-signature', desc: 'Send documents clients sign online.' },
    ],
    ctaTitle: 'Get the sign-off without the chasing',
    ctaSubtitle: 'Clienter sends documents your client can sign online and keeps them with the project. Start free.',
    disclaimer: LEGAL_DISCLAIMER,
  },

  {
    slug: 'website-change-request-form',
    path: '/templates/website-change-request-form',
    title: 'Website Change Request Form',
    tagline: 'Price a change and get it approved before you build it.',
    metaTitle: 'Website Change Request Form Template',
    metaDescription:
      'A copy-ready website change request form for developers: what changes, why, affected pages, added cost, new date and client approval before work begins.',
    keywords: ['website change request form template', 'change request form', 'web design change order'],
    eyebrow: 'Change request',
    h1: 'Website change request',
    h1Highlight: 'form',
    subheading:
      'Turn “can we just add…” into a clear decision: what changes, what it costs, what it does to the launch date, and who approved it.',
    intro: [
      'A website change request form records a request that falls outside the agreed scope, with its cost and its effect on the schedule, so that the client can say yes or no before any work starts. It is the everyday version of a change order, short enough that you will actually use it.',
      'First decide what kind of request it is. A bug means the site does not do what was agreed, so you fix it at no charge. A revision is feedback on work in progress and uses one of the included rounds. A change request is anything new or different after approval, and that is what this form is for.',
      'The client fills in the top half, or you do it for them from their message. You fill in the bottom half and send it back for approval.',
    ],
    templateTitle: 'Website Change Request',
    templateBody: `WEBSITE CHANGE REQUEST

Request no:     [CR-001]
Project:        [PROJECT NAME]
Requested by:   [NAME, ROLE]
Date:           [DATE]

PART A: THE REQUEST (client, or developer from the client's message)

1. What should change?
[Describe the result you want, not how to build it.]

2. Why is it needed?
[What problem does it solve, or what has changed in the business?]

3. Which pages or features does it affect?
[Page addresses or feature names]

4. When is it needed?
[ ] Before launch   [ ] After launch is fine   [ ] Fixed date: [DATE, REASON]

5. Attachments
[Text, images, examples, links]

PART B: THE ASSESSMENT (developer)

6. Type
[ ] Bug: does not match what was agreed (no charge)
[ ] Revision: uses round [__] of [__] included
[ ] Change: outside the agreed scope

7. What will be done
[Specific and countable, e.g. "One new page template, two pages populated"]

8. What is not included
[e.g. Copywriting, translation, paid plugin licence]

9. Effect on other work
[Design, content, SEO redirects, integrations, testing]

10. Cost
[CURRENCY][AMOUNT] fixed   or   estimated [__] hours at [CURRENCY][RATE]
Third-party costs: [NONE / DETAILS]
Payment: [WITH NEXT INVOICE / BEFORE WORK STARTS]

11. Effect on schedule
Current delivery date:              [DATE]
New delivery date if approved:      [DATE]
This price and date are valid until: [DATE]

PART C: THE DECISION (client)

[ ] Approved: please go ahead on the terms above
[ ] Approved for a later phase
[ ] Not approved: continue with the original scope

Name:       [APPROVER NAME]
Signature:  __________________________
Date:       __________

Work on this change starts after approval. All other terms of the
agreement dated [DATE] stay the same.`,
    howToUse: [
      'When a request arrives by chat, on a call or by email, copy it into Part A the same day in the client’s own words.',
      'Decide the type in Part B before you estimate. If it turns out to be a bug, say so and fix it; you do not need the rest of the form.',
      'Estimate the whole effect, including design, testing and redirects, and then write down the new delivery date. Date changes surprise clients more than prices do.',
      'Send it for a decision and carry on with the original scope while you wait. Do not start on trust.',
      'File the approved form with the contract and add the amount to the next invoice.',
    ],
    tips: [
      'Offer three answers, not two. “Approved for a later phase” lets a client keep the idea without delaying the launch.',
      'Absorb a small change when it takes minutes and you want to, but still log it at zero cost. A record of favours makes the first paid change easier to discuss.',
      'If one project collects many small requests, group them into one change request a week rather than sending several forms a day.',
      'On a care plan, the form is only needed when a task falls outside the plan or would use more than the included time.',
      'Number your requests. “CR-004” is much easier to find on an invoice than “the slider thing”.',
    ],
    faqHeading: 'Change request FAQs',
    faqs: [
      { q: 'What is the difference between a change request and a change order?', a: 'A change request is the question, and a change order is the approved answer that alters the contract. On small website projects it makes sense to keep both on one page, which is what this form does: Part A is the request, and Part C turns it into an agreed change.' },
      { q: 'Should I charge for small changes?', a: 'It is up to you, but decide it openly. A practical rule is to absorb anything under about fifteen minutes, up to a limit you choose, and to log each one. When the limit is reached, group the rest into a paid change. What causes trouble is charging for the sixth small change after five silent free ones.' },
      { q: 'How is a change different from a revision round?', a: 'A revision adjusts something that has not been approved yet, within the direction you agreed. A change alters something already approved, or adds something that was never in the scope. If the design was signed off last week and the client wants a different layout, that is a change even if it feels like feedback.' },
      { q: 'Who should approve a change request?', a: 'The person who can commit the client’s money and accept a later date. Name that person in your contract. Your contact can raise as many requests as they like, but work should start only on the approver’s yes, in writing.' },
      { q: 'Does a maintenance task need a change request?', a: 'Not if it is covered by the plan. Log it, do it, and include it in the monthly report. Use the form when the task is excluded from the plan, needs more than the included time, or changes how the site works.' },
    ],
    related: [
      { href: '/blog/how-to-prevent-scope-creep', label: 'How to prevent scope creep', desc: 'The habits that make this form work.' },
      { href: '/blog/web-design-revision-rounds', label: 'Revision rounds', desc: 'Where a revision ends and a change begins.' },
      { href: '/glossary/change-order', label: 'Change order', desc: 'The formal term, explained.' },
      { href: '/features/quotations', label: 'Quotations', desc: 'Price the extra work and send it.' },
    ],
    ctaTitle: 'Keep every change on the project',
    ctaSubtitle: 'Clienter keeps scope, approvals and invoices on one client record. Start free.',
    disclaimer: LEGAL_DISCLAIMER,
  },

  {
    slug: 'website-handover-document',
    path: '/templates/website-handover-document',
    title: 'Website Handover Document',
    tagline: 'Who owns what, where it lives, and when it renews.',
    metaTitle: 'Website Handover Document Template',
    metaDescription:
      'A fill-in website handover document for developers: domain, DNS, hosting, logins, licences, renewal dates, access removal and support terms in one place.',
    keywords: ['website handover document template', 'website handover template', 'website handover form'],
    eyebrow: 'Handover document',
    h1: 'Website handover document',
    h1Highlight: 'template',
    subheading:
      'A fill-in document the client keeps: accounts and owners, renewal dates, how to make everyday edits, and who to call when something breaks.',
    intro: [
      'A website handover document tells the client what they own, where each part of the site lives, what renews and when, and how to get help. It is a reference the business will use for years, often after both you and the person who hired you have moved on.',
      'This is the document itself, ready to fill in. For the order of work on the day, including training, backups and the final invoice, use it together with the website handover checklist.',
      'One rule before you start: this file lists accounts, never passwords. Documents get forwarded, printed and left in shared drives. Send credentials separately through a password manager or an encrypted vault.',
    ],
    templateTitle: 'Website Handover Document',
    templateBody: `WEBSITE HANDOVER DOCUMENT

Website:        [URL]
Client:         [CLIENT NAME]
Prepared by:    [YOUR NAME / BUSINESS]
Handover date:  [DATE]
Launch date:    [DATE]

1. WHAT WAS BUILT
[Two or three plain sentences: pages, main features, integrations.]
Platform and version:  [e.g. CMS, theme, framework]
Not included:          [What the site does not do]

2. DOMAIN AND DNS
Domain:                  [DOMAIN]
Registrar:               [NAME]
Registered owner:        [CLIENT'S LEGAL NAME]
Account login email:     [CLIENT EMAIL]
DNS managed at:          [REGISTRAR / HOST / CDN]
Auto-renew:              [ON / OFF]     Expires: [DATE]
Two-factor login:        [ON / OFF]     Recovery held by: [NAME]
Records not to delete:   [e.g. MX, SPF, DKIM, verification records]

3. HOSTING AND FILES
Hosting provider, plan:  [NAME, PLAN]
Account owner:           [CLIENT]
Backups:                 [WHERE, HOW OFTEN, KEPT FOR HOW LONG]
Last test restore:       [DATE]
Launch backup stored at: [LOCATION]
Source code / design:    [LOCATION, OWNER]

4. ACCOUNTS (no passwords in this file)
  Service            What it does          Owner email      Your access
  [CMS admin]        [Edit the site]       [CLIENT]         [Removed / kept]
  [Analytics]        [Visitor data]        [CLIENT]         [Removed / kept]
  [Search Console]   [Google indexing]     [CLIENT]         [Removed / kept]
  [Email delivery]   [Form messages]       [CLIENT]         [Removed / kept]
  [Payments]         [Takes orders]        [CLIENT]         [None]
Credentials were sent by: [PASSWORD MANAGER / VAULT / ONE-TIME LINK] on [DATE]

5. RENEWALS
  Item               Renews on     Cost            Paid by     Reminder set
  [Domain]           [DATE]        [AMOUNT/year]   [CLIENT]    [YES / NO]
  [Hosting]          [DATE]        [AMOUNT/year]   [CLIENT]    [YES / NO]
  [Theme licence]    [DATE]        [AMOUNT/year]   [CLIENT]    [YES / NO]
  [Plugin licence]   [DATE]        [AMOUNT/year]   [CLIENT]    [YES / NO]
  [Fonts / images]   [DATE]        [AMOUNT/year]   [CLIENT]    [YES / NO]
What stops working if each one lapses: [NOTES]

6. EVERYDAY TASKS
  Edit text on a page:          [LINK TO SHORT VIDEO OR STEPS]
  Replace an image:             [LINK]
  Add a post or news item:      [LINK]
  Change contact details:       [LINK, AND EVERY PLACE THEY APPEAR]
  Read form submissions:        [LINK]
Please do not change without asking: [e.g. theme files, DNS, plugins]

7. SUPPORT
Warranty:          [START DATE] to [END DATE], covering [DEFECTS IN WORK SUPPLIED]
After that:        [MAINTENANCE PLAN / HOURLY RATE]
Report a problem:  [EMAIL OR PORTAL]
Response time:     [TIME]
Updates are applied by: [NAME / NOBODY UNTIL A PLAN IS AGREED]

8. ACCESS REMOVAL
  [ ] Client confirmed they can log in to every account in section 4
  [ ] Shared passwords changed by the client
  [ ] Developer accounts removed, or listed above with the reason they stay
  [ ] Old API keys and deployment keys replaced or revoked

9. RECEIPT
I have received this document and the access listed in section 4.
Name:       [CLIENT NAME]
Signature:  __________________________
Date:       __________`,
    howToUse: [
      'Create the file at the start of the build and fill in each account as it is set up. Reconstructing it at the end is how things get missed.',
      'Log in to the registrar and read the registered owner from the record itself. Do not rely on what the client remembers.',
      'Fill in the renewals table with real dates, then put the first two in the client’s calendar while you are on the handover call.',
      'Send passwords separately, ask the client to log in to every account while you wait, and only then remove your own access.',
      'Get the receipt signed, save a copy with the project and store the launch backup next to it.',
    ],
    tips: [
      'The registered owner of the domain should be the client’s business, using an email address that will outlive any one employee.',
      'If you plan to move a domain to another registrar, check the timing first. ICANN’s guidance for generic domains such as .com says a registrar may refuse a transfer within 60 days of registration or of a previous transfer, and that changing the registrant’s name, organisation or email can trigger a 60-day lock. Country domains have their own rules.',
      'Turn on two-factor login before handover and make sure the recovery codes belong to the client, not to your phone.',
      'List the DNS records that must not be deleted. Email that stops working after a well-meant tidy-up is hard for a client to diagnose.',
      'Keep admin access only if you have a maintenance agreement. Otherwise you carry a security risk that nobody is paying you for.',
    ],
    faqHeading: 'Website handover document FAQs',
    faqs: [
      { q: 'Who should own the domain?', a: 'The client, registered in their legal name and in an account they control. You can have delegated access if the registrar offers it. A domain in the developer’s name becomes a serious problem the day either of you wants to part ways, so correct it before handover rather than after.' },
      { q: 'How do I send passwords safely?', a: 'Use a shared vault in a password manager, or a one-time link that expires after it is opened. Do not put them in this document, in an email or in a chat. After the client confirms that a login works, ask them to change the password so that you no longer know it.' },
      { q: 'Should I keep admin access after handover?', a: 'Only when you are being paid to maintain the site, and then with your own named account rather than a shared one. Without a maintenance agreement, remove your access and get written confirmation. If something is later changed or breached, it is clear that it was not through you.' },
      { q: 'Can a domain be moved to another registrar straight after handover?', a: 'Not always. For generic domains such as .com, ICANN’s guidance says a registrar may deny a transfer in the first 60 days after registration or after an earlier transfer, and a change of registrant details can also start a 60-day lock. Moving the domain between accounts at the same registrar is often simpler. Check the registrar’s own policy, and the local rules for country domains.' },
      { q: 'What belongs in the renewals table?', a: 'Everything that stops working if somebody forgets to pay: domain, hosting, SSL if it is not automatic, theme and plugin licences, fonts, stock images, email delivery and any paid integration. For each one, record the date, the cost, who pays and what breaks if it lapses.' },
    ],
    related: [
      { href: '/blog/website-handover-checklist', label: 'Website handover checklist', desc: 'The steps to run on handover day.' },
      { href: '/docs/projects/secrets-vault', label: 'Secrets vault', desc: 'Encrypted storage for project credentials.' },
      { href: '/docs/projects/domain-hosting', label: 'Domain & hosting tracking', desc: 'Record expiry dates on the project.' },
      { href: '/blog/website-warranty-period', label: 'Website warranty period', desc: 'What to put in the support section.' },
    ],
    ctaTitle: 'Keep the handover with the client',
    ctaSubtitle: 'Clienter stores projects, documents and renewal dates on one client record. Start free.',
  },
]

export const TEMPLATE_BY_SLUG: Record<string, TemplateConfig> = Object.fromEntries(
  TEMPLATES.map((t) => [t.slug, t]),
)
