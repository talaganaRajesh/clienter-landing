import type { BlogPost } from '../_type'

export const POST: BlogPost = {
  slug: 'client-stopped-responding-mid-project',
  title: 'Client Stopped Responding Mid-Project? What to Do, Step by Step',
  metaTitle: 'Client Gone Quiet Mid-Project? What to Do',
  description:
    'A web developer’s plan for a client who stops replying: follow-up messages, pausing work, a dormancy clause, restart terms, and what to do with the site.',
  date: '2026-12-22',
  author: 'Talagana Rajesh',
  category: 'Web & software projects',
  categorySlug: 'web-development',
  tags: ['client management', 'web development', 'contracts', 'process', 'cash flow'],
  primaryKeyword: 'client stopped responding mid project',
  featured: false,
  intro:
    'When a client has stopped responding mid-project, the website is rarely the problem. A budget has frozen, the person who hired you has moved on, or somebody is embarrassed that they still have not written the About page. Your job is to find out which it is with as few messages as possible, and to protect your schedule and your money while you wait. The plan below runs for about four weeks, from the first missed reply to a formal pause, with messages you can copy at each step. It is practical guidance, not legal advice.',
  body: [
    { type: 'h2', text: 'First, work out what is actually blocked', id: 'what-is-blocked' },
    { type: 'p', text: 'Before you write anything, open the project and answer one question: what is the next thing that cannot happen without the client? Silence means different things depending on the answer, and so does the message you should send.' },
    { type: 'table', headers: ['What you are waiting for', 'Likely reason for the silence', 'Best first move'], rows: [
      ['Page copy, photos or logins', 'The task is too big, and they feel guilty about it', 'Shrink it: ask for one page, or offer to write it for a fee'],
      ['Feedback on a design', 'They are unsure, or a colleague disagrees', 'Offer a 15-minute call and two options to choose between'],
      ['Sign-off to launch', 'Something else in the business has to happen first', 'Ask for the date that depends on, not for approval'],
      ['Payment of an invoice', 'Cash flow, or a dispute they have not raised', 'Ask directly whether there is a problem with the invoice'],
      ['Nothing, you owe them something', 'They are waiting for you', 'Send it today, with an apology if it is late'],
    ] },
    { type: 'p', text: 'Check the last row honestly. It is easy to feel ignored by a client who believes the ball is in your court.' },

    { type: 'h2', text: 'A follow-up schedule with messages to copy', id: 'follow-up-schedule' },
    { type: 'p', text: 'Four messages, each one doing something different. Repeating “just checking in” five times teaches the client that your messages can be ignored. Adjust the gaps to the size of the project, and count from the day a reply was due.' },
    { type: 'h3', text: 'Day 3: make it easy' },
    { type: 'quote', text: 'Hi [NAME], the only thing I need to keep [PROJECT] moving is [ONE SPECIFIC ITEM]. If it is easier, reply with a rough version or a voice note and I will tidy it up. Once I have it, [NEXT STEP] takes me about [TIME].' },
    { type: 'h3', text: 'Day 10: change the channel' },
    { type: 'p', text: 'Email gets buried and people change jobs. Phone, or message on whatever channel they used last, and copy a second contact if you have one.' },
    { type: 'quote', text: 'Hi [NAME], I have not heard back about [ITEM], so I wanted to check that everything is all right. If priorities have shifted, that is completely fine, just let me know roughly when you expect to pick this up. If somebody else is handling the website now, could you point me to them?' },
    { type: 'h3', text: 'Day 17: name the date' },
    { type: 'quote', text: 'Hi [NAME], I am planning the next few weeks and [PROJECT] is waiting on [ITEM]. If I have it by [DATE], the launch stays on track for [DATE]. If not, I will pause the project on [DATE] and give the slot to other work. Nothing is lost, and we can restart when you are ready.' },
    { type: 'h3', text: 'Day 28: confirm the pause' },
    { type: 'quote', text: 'Hi [NAME], as I mentioned on [DATE], [PROJECT] is now on hold. Completed so far: [LIST]. Outstanding from your side: [LIST]. Invoice [NUMBER] covers the work done to date and is attached. To restart, reply to this email and I will confirm a new schedule. The work in progress is safely stored until [DATE].' },
    { type: 'callout', text: 'Keep every message free of blame. You want the client to feel able to reply after six weeks of silence. The person who feels told off is the one who never comes back, and never pays the last invoice.' },

    { type: 'h2', text: 'Pause the project in writing', id: 'pause-in-writing' },
    { type: 'p', text: 'A project that is neither active nor closed costs you more than one that has ended. You hold a slot for it, you keep its context in your head, and you turn down other work. A written pause ends that. It is not a threat or a termination; it records that nothing will happen until the client acts.' },
    { type: 'ul', items: [
      'State the date the project went on hold and the reason, in neutral words.',
      'List what is finished, what is half-finished, and what you are still waiting for.',
      'Say what happens to the schedule: a restart is planned around your availability at that time.',
      'Attach the invoice for work already completed.',
      'Say how long you will keep the files and staging site.',
    ] },

    { type: 'h2', text: 'Money: work done, deposits and unbilled milestones', id: 'money' },
    { type: 'p', text: 'Read your agreement first, because it decides most of this. If it says nothing, the reasonable position is that finished work is payable and unstarted work is not. Work through it in this order.' },
    { type: 'ol', items: [
      'Invoice every milestone that is complete but not billed. Do it at the pause, not months afterwards.',
      'For a half-finished stage, invoice the portion you can show. Screenshots, a staging link and a dated list of what was done make that easy to accept.',
      'Set the deposit against the work already done, and show the sum in the invoice. If the deposit covers more than you have delivered, say so and explain what it still buys.',
      'Do not bill for future stages unless your contract has a clause that makes them payable on a pause.',
      'If the client disputes a figure or the amount is large, get local advice before you go further. The rules on deposits and part-finished work vary by country.',
    ] },

    { type: 'h2', text: 'The staging site, domain and files', id: 'staging-and-files' },
    { type: 'p', text: 'This is where a website project differs from other freelance work: you may be holding things that belong to the client.' },
    { type: 'ul', items: [
      'Staging site: take a full backup, then keep it behind a password and out of search engines. Tell the client the date you will take it down.',
      'Domain and hosting: if either is in your account, plan to move it into the client’s name whatever else happens. Never let a client’s domain expire because they are ignoring you about something else, and never use it as leverage.',
      'Existing live site: leave it exactly as it is. A paused rebuild is not a reason to touch the site they are trading on.',
      'Client content and logins: keep them secure, and remove your access to systems you no longer need.',
      'Your unpaid work: you can hold back source files and final handover until the invoice is settled, if your agreement says ownership passes on payment.',
    ] },

    { type: 'h2', text: 'A dormancy clause for your next contract', id: 'dormancy-clause' },
    { type: 'p', text: 'Everything above is easier when the client agreed to it before the project started. This clause turns an awkward personal decision into the next step of a process. Adapt the numbers, and have it reviewed with the rest of your agreement.' },
    { type: 'quote', text: 'If the Client does not provide required content, access, feedback or approval within [14] days of a written request, the delivery dates move by at least the length of the delay. If the delay reaches [30] days, [YOUR BUSINESS] may place the project on hold by written notice and invoice for all work completed to that date. A project on hold may be restarted within [90] days, subject to availability and a restart fee of [AMOUNT]. After [90] days on hold, either party may end the agreement in writing, and any further work will be quoted as a new project.' },
    { type: 'p', text: 'Mention it out loud at kickoff, in a friendly sentence: “If things go quiet for a month, I pause the project and we rebook, so nobody is left hanging.” A term the client has heard is far easier to use than one they have to find.' },

    { type: 'h2', text: 'Restarting a paused project', id: 'restarting' },
    { type: 'p', text: 'If a quiet client comes back, be pleased, and be careful. The project they return to is not the one they left.' },
    { type: 'ol', items: [
      'Ask what changed. New owner, new budget and new offer all affect the scope.',
      'Re-read the scope together and confirm in writing what still applies.',
      'Check the technical state: updates to the CMS, plugins and any integrations may need time before the build can continue.',
      'Settle outstanding invoices, and take the restart fee or the next milestone up front.',
      'Give a new date based on today’s workload, not on the original plan.',
      'Fix the original blockage first. If it was content, get the content before you book the build.',
    ] },
    { type: 'p', text: 'It helps if everything is where you left it. Clienter keeps the project, its signed documents, invoices and messages on one client record, and the client can see the stage and their documents in the portal without asking you for an update. That does not make anybody reply, but it does make the pause, the invoice and the restart quick to put together.' },
  ],
  faqs: [
    { q: 'How long before I treat a project as dormant?', a: 'Around thirty days without a reply to a specific written request is a reasonable point to pause it, after at least three attempts on more than one channel. Use a shorter limit for small, fast projects. Put the number in your contract so that pausing is an agreed step rather than a reaction.' },
    { q: 'Can I invoice for work done so far?', a: 'Yes, for work you have completed and can show, subject to what your agreement says. Bill finished milestones in full, bill part-finished stages for the portion delivered, and set any deposit against the total. Do not invoice future stages unless the contract makes them payable when a project is paused.' },
    { q: 'Should I take the staging site down?', a: 'Not straight away. Back it up, keep it password-protected and out of search engines, and tell the client the date it will be removed. Sixty to ninety days is generous. Never take down or change the client’s existing live site because the rebuild has stalled.' },
    { q: 'Can I charge a restart fee?', a: 'Yes, if it is in the agreement. It covers the time needed to pick the project up again, update the software and reschedule other work. If you had no such clause, you can still quote the restart work honestly as a separate line rather than calling it a penalty.' },
    { q: 'What should the final notice say?', a: 'State that the project is on hold from a specific date, list what is done and what is outstanding, attach the invoice for completed work, say how long files are kept, and explain how to restart. Keep the tone neutral. It should read as an administrative update that someone would feel comfortable answering.' },
  ],
  related: [
    { href: '/blog/how-to-collect-content-from-website-clients', label: 'Getting content from website clients', desc: 'Preventing the most common cause of silence.' },
    { href: '/blog/website-project-milestone-payments', label: 'Milestone payments', desc: 'Billing so that a pause does not hurt.' },
    { href: '/blog/how-to-handle-late-paying-clients', label: 'Handling late-paying clients', desc: 'When it is the invoice that goes quiet.' },
    { href: '/templates/freelance-contract-template', label: 'Contract template for web projects', desc: 'Includes a pause and restart clause.' },
    { href: '/features/client-portal', label: 'Client portal', desc: 'Where clients see what the project needs.' },
  ],
}
