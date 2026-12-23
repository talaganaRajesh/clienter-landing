import type { BlogPost } from '../_type'

export const POST: BlogPost = {
  slug: 'website-warranty-period',
  title: 'Website Warranty Period After Launch: How Long, and What It Covers',
  metaTitle: 'Website Warranty Period After Launch',
  description:
    'How long to guarantee a website after launch, what counts as a bug, what is excluded, and a clause you can adapt before support moves to a care plan.',
  date: '2026-12-22',
  author: 'Talagana Rajesh',
  category: 'Web & software projects',
  categorySlug: 'web-development',
  tags: ['contracts', 'web development', 'launch', 'retainers', 'client management'],
  primaryKeyword: 'website warranty period after launch',
  featured: false,
  intro:
    'A website warranty period is the time after launch in which you fix defects in your own work at no charge. For a typical marketing site, thirty days is a sensible default; sixty to ninety suits a build with logins, payments or custom integrations. The length matters less than three other lines most agreements leave out: what counts as a defect, the date the clock starts, and what happens on the day it ends. Those lines decide whether a warranty is a professional courtesy or an open-ended support contract nobody priced. This is practical guidance, not legal advice.',
  body: [
    { type: 'h2', text: 'How long should a website warranty last?', id: 'how-long' },
    { type: 'p', text: 'Long enough for the site to be used properly, and no longer. A defect in a brochure site shows up in the first week, because the first week is when people look at every page. A defect in a monthly billing run cannot show up until a month has passed. Set the period by asking how long it takes for every feature to be used at least once in real conditions.' },
    { type: 'table', headers: ['Type of build', 'Suggested period', 'Why'], rows: [
      ['Landing page or small brochure site', '14 to 30 days', 'Every page and form is seen almost immediately'],
      ['Marketing site on a CMS', '30 days', 'Covers the client’s first few rounds of editing'],
      ['Online store', '30 to 60 days', 'Needs real orders, refunds, discount codes and stock changes'],
      ['Site with logins, bookings or integrations', '60 to 90 days', 'Edge cases appear as real accounts and data build up'],
      ['Custom web application', '90 days, or one full business cycle', 'Month-end, renewals and reports have to run at least once'],
    ] },
    { type: 'p', text: 'These are judgement calls rather than an industry standard. Contracts vary widely, and consumer or business law where you work may give your client rights that no clause can shorten. If a client asks for longer, it is reasonable to agree and price it. A six-month warranty is a real commitment of future time, so it belongs in the quote rather than in a goodwill gesture at the end of a call.' },

    { type: 'h2', text: 'What counts as a bug, and what does not', id: 'bug-or-change' },
    { type: 'p', text: 'One test settles most cases: does the site do what the approved specification or signed-off design says it does? If not, it is a defect and it is yours. If it does, and the client now wants something different, it is a change. The test only works if there is a specification or a sign-off to compare against, which is the best argument for getting both.' },
    { type: 'table', headers: ['What the client reports', 'Covered?', 'What to do'], rows: [
      ['The contact form no longer sends email, and nothing was changed', 'Yes, if the form was yours', 'Fix it, then check whether the mail service or its credentials changed'],
      ['The menu overlaps the logo on an iPhone', 'Yes, if that device was in the agreed list', 'Fix it'],
      ['The layout breaks in a browser nobody agreed to support', 'No', 'Quote it, or absorb it if it is minutes'],
      ['A page looks broken after the client pasted in text from Word', 'No, it is an edit', 'Fix it once with a short explanation, then charge'],
      ['A plugin update broke the gallery', 'Usually no', 'Offer to fix it as paid work, or under a care plan'],
      ['We would like the team page to have filters', 'No, it is a new feature', 'Send a change request with a price'],
      ['The approved headline now feels wrong', 'No, it was signed off', 'Treat it as a content edit'],
      ['The site is slow', 'It depends', 'Compare with any speed target in the scope, then check what was added since launch'],
      ['An old URL gives a 404', 'Yes, if redirects were in scope and it was in the list', 'Add the redirect'],
    ] },
    { type: 'callout', text: 'For anything ambiguous, decide in the client’s favour once and say that you are doing it: “This one falls outside the warranty, but it is a ten-minute fix so I have done it.” The client gets the help, and the boundary stays where it was.' },

    { type: 'h2', text: 'When the clock starts: sign-off, launch or delivery', id: 'when-it-starts' },
    { type: 'p', text: 'This is the line that causes the argument, because a site can be finished, approved and launched on three different days. If the agreement just says “thirty days’ warranty”, each side will count from the date that suits it.' },
    { type: 'ul', items: [
      'Launch date is the best default. It is public, easy to prove, and it is when real use begins.',
      'Written sign-off is better when the client controls the launch. If you deliver in March and they go live in July, a warranty that starts at launch has you guaranteeing a build that sat on staging for four months.',
      'Delivery of the files works when somebody else is hosting or deploying the site.',
    ] },
    { type: 'p', text: 'The wording that handles all three is “the earlier of launch, or fourteen days after written sign-off”. A stalled launch then stops being your open liability. Whichever you choose, write the actual start and end dates on the sign-off form or in the launch email, so nobody has to work them out later.' },

    { type: 'h2', text: 'A warranty clause you can adapt', id: 'warranty-clause' },
    { type: 'p', text: 'Plain language, five short parts. Replace the brackets, and have a professional review it alongside the rest of your contract before you rely on it.' },
    { type: 'quote', text: '1. Warranty period. For [30] days from the earlier of (a) the date the website is launched or (b) [14] days after written sign-off, [YOUR BUSINESS] will correct defects in the work it supplied at no additional charge.' },
    { type: 'quote', text: '2. Meaning of defect. A defect is a failure of the website to perform as described in the agreed scope or signed-off design, on the browsers and devices listed in that scope, which can be reproduced.' },
    { type: 'quote', text: '3. Not covered. The warranty does not cover new features or content; changes to anything already approved; problems caused by edits, code, plugins or configuration added by anyone other than [YOUR BUSINESS]; updates to or failures of third-party software, hosting, browsers or services; or loss caused by compromised passwords.' },
    { type: 'quote', text: '4. Reporting. The Client will report defects in writing to [EMAIL OR PORTAL] within the warranty period, with the page address and a description or screenshot. Defects reported within the period are covered even if the correction is completed after it ends.' },
    { type: 'quote', text: '5. After the period. Support after the warranty period, and any work outside it, is available under a maintenance plan or at [RATE] per hour, estimated in advance.' },
    { type: 'p', text: 'The last sentence of part 4 is there for the client, and it is worth keeping. It removes the incentive to dump thirty vague items on you on day twenty-nine, and it is the first thing a careful client will ask about.' },

    { type: 'h2', text: 'Third-party plugins, updates and client edits', id: 'plugins-and-edits' },
    { type: 'p', text: 'Most post-launch faults on a CMS site come from something changing around your code rather than from your code. A plugin updates itself, the host moves to a new PHP version, an API key expires, or the client installs a pop-up tool. You cannot guarantee software you do not control, but you can make the cause easy to establish.' },
    { type: 'ol', items: [
      'Take a full backup at launch and label it as the launch version. When something breaks, restore it to staging. If the fault is not there, it arrived later.',
      'Record the versions of the core, theme and every plugin on launch day, in the handover document.',
      'Decide who applies updates during the warranty period and write it down. If nobody owns updates, either switch off automatic major updates until the period ends or accept that you will be diagnosing them.',
      'Give the client an editor account rather than an administrator account for daily work. Fewer things can be changed by accident.',
    ] },
    { type: 'p', text: 'Then there is the visit where you spend an hour finding out that the fault was not yours. Say in advance how that is treated. A fair rule is that the first investigation is free, and later ones are billed when the cause turns out to be outside the warranty.' },

    { type: 'h2', text: 'What happens when the warranty ends', id: 'when-it-ends' },
    { type: 'p', text: 'Nothing should happen by surprise. A short message a week before the end does two jobs: it flushes out anything the client has been meaning to mention, and it opens the maintenance conversation at a natural moment.' },
    { type: 'quote', text: 'Hi [NAME], the warranty on the new site runs until [DATE]. If anything is not working the way we agreed, send it over before then and I will fix it at no charge. After that date, updates, backups and small changes are covered by the maintenance plan I sent with the handover, or I can help at my hourly rate when you need it. Would you like me to start the plan from [DATE]?' },
    { type: 'p', text: 'If the client declines the plan, reply once to confirm it in writing: updates and backups are now theirs to look after, and you are available by the hour. That email is short, polite, and very useful a year later when an outdated plugin is exploited.' },

    { type: 'h2', text: 'Logging warranty requests so they do not sprawl', id: 'logging-requests' },
    { type: 'p', text: 'Keep warranty work in one list with four columns: date reported, what was reported, whether it is a defect or a change, and the date closed. It takes seconds per item. By the end of the period it tells you how much the warranty really cost, whether a type of build needs a longer testing stage, and whether this client is a good fit for a care plan.' },
    { type: 'p', text: 'In Clienter that list can be a task board on the website project, next to the signed agreement and the final invoice, so the scope you are comparing against is on the same record. When the site moves to a care plan, a retainer project carries on from there. A shared document does the same job if you keep it up to date.' },
  ],
  faqs: [
    { q: 'Is a 30-day website warranty enough?', a: 'For a marketing site it usually is, because every page and form gets used within the first few weeks. Allow sixty to ninety days for sites with logins, bookings, payments or integrations, and at least one full billing or reporting cycle for a custom application. The aim is for every feature to be used once in real conditions before the period ends.' },
    { q: 'Is a plugin update that breaks the site covered by the warranty?', a: 'Normally not, because the change was made by a third party after you delivered working software. Say so explicitly in the clause, record plugin versions on launch day, and state who applies updates during the period. If your own code used a plugin in an unsupported way, the fair answer is to fix it.' },
    { q: 'Does the warranty start at sign-off or at launch?', a: 'Whichever your agreement says, so it has to say something. Launch is the clearest default. If the client controls the launch date, use the earlier of launch or fourteen days after written sign-off, so that a site waiting on staging does not extend your commitment for months.' },
    { q: 'Do client edits void the warranty?', a: 'They should not cancel the whole warranty, only exclude the problems those edits cause. A client who changes a phone number has not affected your contact form. Restoring the launch-day backup to staging is the quickest way to show whether a fault existed before the edit.' },
    { q: 'Can I charge for investigating something that is not a bug?', a: 'Yes, if you said so beforehand. A workable rule is that the first investigation is free and later ones are billed at your hourly rate when the cause is outside the warranty. Without that rule in writing, treat it as goodwill and add the line to your next contract.' },
  ],
  related: [
    { href: '/templates/website-sign-off-form', label: 'Website sign-off form', desc: 'Records the version approved and the warranty dates.' },
    { href: '/blog/website-handover-checklist', label: 'Website handover checklist', desc: 'What to give the client on handover day.' },
    { href: '/blog/web-development-contract-essentials', label: 'Web development contract essentials', desc: 'The clauses that sit around this one.' },
    { href: '/blog/wordpress-maintenance-plan-pricing', label: 'Maintenance plan pricing', desc: 'What to offer when the warranty ends.' },
    { href: '/features/retainer-management', label: 'Retainer management', desc: 'Running care plans after the warranty.' },
    { href: '/templates/website-change-request-form', label: 'Website change request form', desc: 'For requests that turn out not to be bugs.' },
  ],
}
