import type { HelpArticle } from '../docs/types'

const SUPPORT_FOOTER = '\n\nStill need help? Contact us at support@clienter.co.in or use the Help button in the app.'

export const HELP_REMAINING: Record<string, HelpArticle> = {
  // ─── TEAM ────────────────────────────────────────────────────────────
  'team/invite': {
    slug: 'team/invite',
    title: 'How do I invite a team member?',
    metaTitle: 'Invite Team Members to Clienter — Step-by-Step Guide',
    metaDescription: 'Learn how to invite team members to your Clienter workspace, choose a role for each person, and manage pending invites on any plan.',
    category: 'Team',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Team', href: '/help#team' },
      { label: 'Invite a team member', href: '/help/team/invite' }
    ],
    answer: 'You can invite team members from your workspace settings. The number of teammates you can add, not counting you as the owner, depends on your plan. See the pricing page for the current limits on each plan.',
    steps: [
      'Open app.clienter.co.in and go to Settings → Team.',
      'Click "Invite Member" in the top-right corner.',
      'Enter your team member\'s email address.',
      'Select a role for the new member (Admin, Manager, or Member).',
      'Click "Send Invite" — they\'ll receive an email with a link to join.',
      'The invite expires after 7 days. You can resend it from the Pending tab if needed.'
    ],
    sections: [
      {
        id: 'plan-limits',
        heading: 'Team size by plan',
        level: 2,
        content: 'Your plan determines how many teammates you can invite. You, the owner, do not count toward the limit. The pricing page lists the number for each plan. You can upgrade at any time from Settings → Billing to unlock more seats.',
        callout: { type: 'info', text: 'Upgrading your plan instantly unlocks additional seats — no need to re-invite existing members.' }
      },
      {
        id: 'pending-invites',
        heading: 'Managing pending invites',
        level: 2,
        content: 'Pending invites appear under Settings → Team → Pending. You can resend or revoke any invite from there. Revoking an invite immediately invalidates the join link.'
      }
    ],
    relatedLinks: [
      { title: 'What roles can I assign?', href: '/help/team/roles' },
      { title: 'I\'ve hit my team member limit', href: '/help/team/limits' },
      { title: 'How do I remove a team member?', href: '/help/team/remove' }
    ],
    relatedDocs: [
      { title: 'Team Management', href: '/docs/team' },
      { title: 'Plans & Pricing', href: '/pricing' }
    ]
  },

  'team/roles': {
    slug: 'team/roles',
    title: 'What roles can I assign?',
    metaTitle: 'Team Roles & Permissions in Clienter',
    metaDescription: 'Understand the Admin, Manager, and Member roles in Clienter and what permissions each role has for managing clients, invoices, and team settings.',
    category: 'Team',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Team', href: '/help#team' },
      { label: 'Team roles', href: '/help/team/roles' }
    ],
    answer: 'Clienter offers three roles — Admin, Manager, and Member — each with different levels of access to your workspace. Roles help you control who can manage billing, invite others, or only work on assigned clients.',
    sections: [
      {
        id: 'admin',
        heading: 'Admin',
        level: 2,
        content: 'Full access to everything. Admins can manage billing, invite or remove members, change roles, access all clients and projects, send invoices, and configure integrations. The workspace owner is always an Admin and cannot be downgraded.'
      },
      {
        id: 'manager',
        heading: 'Manager',
        level: 2,
        content: 'Managers can view and manage all clients and projects, create and send invoices, and access reports. They cannot change billing settings, manage team members, or configure integrations.'
      },
      {
        id: 'member',
        heading: 'Member',
        level: 2,
        content: 'Members can only see clients and projects they are assigned to. They can update task statuses, log activity, and communicate within assigned projects. They cannot create invoices, access billing, or view unassigned clients.'
      },
      {
        id: 'changing-roles',
        heading: 'Changing a member\'s role',
        level: 2,
        content: 'Go to Settings → Team, click the three-dot menu next to any member, and select "Change Role." Only Admins can change roles.',
        callout: { type: 'warning', text: 'Downgrading an Admin to Member will immediately restrict their access. Make sure at least one other Admin exists before making changes.' }
      }
    ],
    relatedLinks: [
      { title: 'How do I invite a team member?', href: '/help/team/invite' },
      { title: 'How do I remove a team member?', href: '/help/team/remove' }
    ],
    relatedDocs: [
      { title: 'Team Management', href: '/docs/team' }
    ]
  },

  'team/payroll': {
    slug: 'team/payroll',
    title: 'How does team payroll work?',
    metaTitle: 'Run Monthly Payroll and Payslips in Clienter',
    metaDescription: 'How payroll works in Clienter on the Ultra plan: set monthly salaries and pay days, get payslips each month, and mark them as paid.',
    category: 'Team',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Team', href: '/help#team' },
      { label: 'Team payroll', href: '/help/team/payroll' }
    ],
    answer: 'Payroll on the Ultra plan tracks monthly salaries for your full-time team. You set a salary and a pay day for each person, Clienter prepares the payslips each month, and you mark them as paid.',
    sections: [
      {
        id: 'setup',
        heading: 'Setting up payroll',
        level: 2,
        content: 'Open Payroll, go to the People tab, and choose a team member. Set them as full-time, enter their monthly base salary, add any allowances or deductions, and pick a pay day. A salary that starts mid-month is reduced to match.',
        callout: { type: 'info', text: 'Team payroll is available exclusively on the Ultra plan.' }
      },
      {
        id: 'monthly-run',
        heading: 'What happens each month',
        level: 2,
        content: 'Clienter creates the payslips when the pay day arrives. You can also generate them earlier on the Runs tab, for example to add a bonus. The owner gets a reminder when a salary is due.'
      },
      {
        id: 'payouts',
        heading: 'Paying your team',
        level: 2,
        content: 'Pay the person through your bank or UPI, then click "Mark paid". Clienter records the salary as an expense. It never moves money itself.'
      },
      {
        id: 'freelancers',
        heading: 'What about freelancers?',
        level: 2,
        content: 'Payroll is for full-time team members on a monthly salary. Freelancers are paid per project from the Payments page. There are no hourly or weekly rates.'
      }
    ],
    relatedLinks: [
      { title: 'What roles can I assign?', href: '/help/team/roles' },
      { title: 'How do I invite a team member?', href: '/help/team/invite' }
    ],
    relatedDocs: [
      { title: 'Team Management', href: '/docs/team' },
      { title: 'Plans & Pricing', href: '/pricing' }
    ]
  },

  'team/remove': {
    slug: 'team/remove',
    title: 'How do I remove a team member?',
    metaTitle: 'Remove a Team Member from Clienter',
    metaDescription: 'Step-by-step instructions to remove a team member from your Clienter workspace, including what happens to their assigned clients and data.',
    category: 'Team',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Team', href: '/help#team' },
      { label: 'Remove a member', href: '/help/team/remove' }
    ],
    answer: 'Admins can remove team members from the workspace at any time. The removed member immediately loses access, and their assigned clients can be reassigned.',
    steps: [
      'Go to Settings → Team.',
      'Find the member you want to remove.',
      'Click the three-dot menu next to their name and select "Remove Member."',
      'Confirm the removal in the dialog.',
      'Optionally reassign their clients and projects to another team member.'
    ],
    sections: [
      {
        id: 'what-happens',
        heading: 'What happens after removal',
        level: 2,
        content: 'The removed member is immediately logged out and can no longer access the workspace. Their activity history (notes, uploaded files, etc.) is preserved. Any clients or projects assigned exclusively to them become unassigned — you\'ll see a prompt to reassign them.',
        callout: { type: 'warning', text: 'Removal is immediate and cannot be undone. To re-add the person, you\'ll need to send a new invite.' }
      }
    ],
    relatedLinks: [
      { title: 'How do I invite a team member?', href: '/help/team/invite' },
      { title: 'What roles can I assign?', href: '/help/team/roles' }
    ],
    relatedDocs: [
      { title: 'Team Management', href: '/docs/team' }
    ]
  },

  'team/limits': {
    slug: 'team/limits',
    title: "I've hit my team member limit",
    metaTitle: 'Team Member Limit Reached — Upgrade Your Clienter Plan',
    metaDescription: 'Hit the team member limit on your Clienter plan? Learn how to upgrade from Free to Pro or Ultra to add more team members to your workspace.',
    category: 'Team',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Team', href: '/help#team' },
      { label: 'Team limit reached', href: '/help/team/limits' }
    ],
    answer: 'Each plan has a teammate limit, not counting the owner. If you see "Team member limit reached," upgrade your plan or remove an existing member to free up a seat. The pricing page lists the limit for each plan.',
    steps: [
      'Go to Settings → Billing.',
      'Review your current plan and the team size it includes.',
      'Click "Upgrade" to move to Pro or Ultra.',
      'Once upgraded, go to Settings → Team → Invite Member to add new people.'
    ],
    sections: [
      {
        id: 'alternative',
        heading: 'Don\'t want to upgrade?',
        level: 2,
        content: 'You can also free up a seat by removing an inactive team member. Go to Settings → Team, click the three-dot menu next to the member, and select "Remove Member." The seat becomes available immediately.',
      }
    ],
    relatedLinks: [
      { title: 'How do I invite a team member?', href: '/help/team/invite' },
      { title: 'How do I remove a team member?', href: '/help/team/remove' }
    ],
    relatedDocs: [
      { title: 'Plans & Pricing', href: '/pricing' }
    ]
  },

  // ─── PORTAL ──────────────────────────────────────────────────────────
  'portal/what-is': {
    slug: 'portal/what-is',
    title: 'What is the client portal?',
    metaTitle: 'Client Portal Overview — Clienter Help',
    metaDescription: 'Learn about Clienter\'s client portal — a branded space where your clients can view project updates, invoices, documents, and communicate with your team.',
    category: 'Client Portal',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Client Portal', href: '/help#portal' },
      { label: 'What is the client portal?', href: '/help/portal/what-is' }
    ],
    answer: 'The client portal is a dedicated, branded space where your clients can log in to view project progress, check invoices, download shared documents, and communicate with your team — without you needing to send manual updates via WhatsApp or email.',
    sections: [
      {
        id: 'why-use',
        heading: 'Why use the client portal?',
        level: 2,
        content: 'Instead of fielding "where\'s my project?" messages, give your clients self-service access. They can see real-time project status, pending and paid invoices, shared files, and leave feedback — all in one place. It makes your agency look more professional and saves hours of back-and-forth communication.'
      },
      {
        id: 'what-clients-see',
        heading: 'What clients can see',
        level: 2,
        content: 'By default, clients see their project timeline and status, invoices (pending and paid), shared documents and deliverables, and a messaging channel to communicate with your team. You control exactly what\'s visible per client from your dashboard.'
      }
    ],
    relatedLinks: [
      { title: 'How do I set up the portal?', href: '/help/portal/setup' },
      { title: 'How does my client log in?', href: '/help/portal/client-login' },
      { title: 'What can clients see on the portal?', href: '/help/portal/features' }
    ],
    relatedDocs: [
      { title: 'Client Portal Guide', href: '/docs/portal' }
    ]
  },

  'portal/setup': {
    slug: 'portal/setup',
    title: 'How do I set up the portal?',
    metaTitle: 'Set Up the Client Portal — Clienter Help',
    metaDescription: 'Step-by-step guide to setting up your Clienter client portal, including branding, enabling access for clients, and choosing what information to share.',
    category: 'Client Portal',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Client Portal', href: '/help#portal' },
      { label: 'Set up the portal', href: '/help/portal/setup' }
    ],
    answer: 'Setting up the client portal takes just a few minutes. Configure your branding, choose what clients can see, and then enable portal access for individual clients.',
    steps: [
      'Go to Settings → Client Portal.',
      'Upload your agency logo and set your brand color — this customizes the portal appearance for your clients.',
      'Choose default visibility settings: project updates, invoices, documents, and messaging.',
      'Navigate to any client\'s profile and toggle "Portal Access" to ON.',
      'Click "Send Portal Invite" — the client receives an email with their login link.',
      'Your client can now log in and see what you\'ve shared with them.'
    ],
    sections: [
      {
        id: 'per-client',
        heading: 'Per-client visibility',
        level: 2,
        content: 'You can override the default visibility settings for each client. For example, you might hide invoices for a client who pays through a separate system, or disable messaging for a client you only communicate with via email.',
        callout: { type: 'tip', text: 'Start with conservative visibility settings and expand as clients get comfortable with the portal.' }
      }
    ],
    relatedLinks: [
      { title: 'What is the client portal?', href: '/help/portal/what-is' },
      { title: 'How does my client log in?', href: '/help/portal/client-login' }
    ],
    relatedDocs: [
      { title: 'Client Portal Guide', href: '/docs/portal' }
    ]
  },

  'portal/client-login': {
    slug: 'portal/client-login',
    title: 'How does my client log in?',
    metaTitle: 'Client Portal Login — Magic Link & Password Options',
    metaDescription: 'Understand how your clients log into the Clienter portal using magic links or passwords, and how to help them if they have trouble accessing it.',
    category: 'Client Portal',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Client Portal', href: '/help#portal' },
      { label: 'Client login', href: '/help/portal/client-login' }
    ],
    answer: 'Clients log into the portal using a magic link sent to their email. On their first visit, they can optionally set a password for future logins. No separate sign-up is needed — access is controlled entirely by you.',
    sections: [
      {
        id: 'magic-link',
        heading: 'Magic link login',
        level: 2,
        content: 'When you enable portal access for a client, they receive an email with a magic link. Clicking it logs them in instantly — no password required. Each magic link is single-use and expires after 15 minutes for security.'
      },
      {
        id: 'password',
        heading: 'Setting a password',
        level: 2,
        content: 'After logging in via magic link, clients can go to their portal settings and set a password. Once set, they can log in with their email and password directly, or continue using magic links — both methods work.',
        callout: { type: 'info', text: 'You don\'t manage client passwords. If a client forgets theirs, they can always use the magic link option on the login page.' }
      },
      {
        id: 'troubleshooting',
        heading: 'Client can\'t log in?',
        level: 2,
        content: 'Check that portal access is enabled for the client (Client Profile → Portal Access). Make sure the client\'s email address is correct. Ask them to check spam/junk folders for the magic link email. You can resend the invite from the client\'s profile page.'
      }
    ],
    relatedLinks: [
      { title: 'Client can\'t access portal', href: '/help/troubleshooting/portal-issues' },
      { title: 'How do I set up the portal?', href: '/help/portal/setup' }
    ],
    relatedDocs: [
      { title: 'Client Portal Guide', href: '/docs/portal' }
    ]
  },

  'portal/features': {
    slug: 'portal/features',
    title: 'What can clients see on the portal?',
    metaTitle: 'Client Portal Features — What Your Clients Can Access',
    metaDescription: 'A full list of what your clients can view and do in the Clienter client portal, including project updates, invoices, documents, and messaging.',
    category: 'Client Portal',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Client Portal', href: '/help#portal' },
      { label: 'Portal features', href: '/help/portal/features' }
    ],
    answer: 'The client portal gives your clients a self-service view into their projects, invoices, documents, and a direct line of communication with your team. You control what each client can see.',
    sections: [
      {
        id: 'projects',
        heading: 'Project updates',
        level: 2,
        content: 'Clients can see the status and timeline of their projects, including milestones and recent activity. They see a clean, read-only view — they can\'t edit project details or see internal notes.'
      },
      {
        id: 'invoices',
        heading: 'Invoices & payments',
        level: 2,
        content: 'Clients can view all invoices you\'ve sent them, see payment status (pending, paid, overdue), and pay directly from the portal via your configured payment methods (Razorpay, PayPal, or bank transfer).'
      },
      {
        id: 'documents',
        heading: 'Shared documents',
        level: 2,
        content: 'Any files or deliverables you share with a client appear in their Documents tab. They can view and download these files. Useful for sharing design mockups, reports, contracts, and final deliverables.'
      },
      {
        id: 'messaging',
        heading: 'Messaging',
        level: 2,
        content: 'The portal includes a messaging channel where clients can send messages and you can reply from your Clienter dashboard. It keeps all communication in one place instead of scattered across WhatsApp, email, and calls.',
        callout: { type: 'tip', text: 'Portal messages also trigger notifications on your end, so you never miss a client message.' }
      },
      {
        id: 'reviews',
        heading: 'Reviews',
        level: 2,
        content: 'After a project is completed, clients can leave a review directly from the portal. These reviews feed into your review badge that you can embed on your website.'
      }
    ],
    relatedLinks: [
      { title: 'What is the client portal?', href: '/help/portal/what-is' },
      { title: 'How do I embed the review badge?', href: '/help/integrations/review-badge' }
    ],
    relatedDocs: [
      { title: 'Client Portal Guide', href: '/docs/portal' }
    ]
  },

  // ─── INTEGRATIONS ────────────────────────────────────────────────────
  'integrations/google-cal': {
    slug: 'integrations/google-cal',
    title: 'Google Calendar setup step-by-step',
    metaTitle: 'Connect Google Calendar to Clienter',
    metaDescription: 'Step-by-step instructions to connect Google Calendar with Clienter and keep your meetings in sync. Available on every plan, including Free.',
    category: 'Integrations',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Integrations', href: '/help#integrations' },
      { label: 'Google Calendar', href: '/help/integrations/google-cal' }
    ],
    answer: 'Connect Google Calendar to Clienter to keep your meetings in sync. Available on every plan, including Free.',
    steps: [
      'Go to Settings → Integrations. You need to be the workspace owner.',
      'Find Google Calendar and tick the consent box.',
      'Connect, then sign in with your Google account.',
      'Allow Clienter to access your calendar events.',
      'You are sent back to Clienter, and the card shows the connected account.'
    ],
    sections: [
      {
        id: 'what-syncs',
        heading: 'What gets synced',
        level: 2,
        content: 'Meetings you create, edit, or cancel in Clienter are updated in your Google Calendar, with a Google Meet link if you want one. Events from Google Calendar appear in Clienter as read-only entries that only you can see. They are refreshed about every 15 minutes. Project deadlines, follow-ups, and payment due dates are not sent to Google.'
      },
      {
        id: 'multiple-accounts',
        heading: 'Which account and calendar are used',
        level: 2,
        content: 'The workspace owner connects one Google account, and Clienter uses its main calendar. Teammates do not need to connect. Add their email to a meeting and Google sends them the invite.',
        callout: { type: 'info', text: 'Google Calendar integration is available on every plan, including Free.' }
      },
      {
        id: 'disconnect',
        heading: 'Disconnecting',
        level: 2,
        content: 'Go to Settings → Integrations and disconnect Google Calendar. Events already in your Google Calendar stay there, and new meetings no longer sync.'
      }
    ],
    relatedLinks: [
      { title: 'Google Calendar not syncing', href: '/help/troubleshooting/calendar-not-syncing' }
    ],
    relatedDocs: [
      { title: 'Integrations Overview', href: '/docs/integrations' }
    ]
  },

  'integrations/meta-ads': {
    slug: 'integrations/meta-ads',
    title: 'Meta Lead Ads setup step-by-step',
    metaTitle: 'Connect Meta Lead Ads to Clienter: Setup Guide [Pro/Ultra]',
    metaDescription: 'Step-by-step guide to connecting Meta (Facebook and Instagram) Lead Ads with Clienter on the Pro and Ultra plans. New leads land in your pipeline.',
    category: 'Integrations',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Integrations', href: '/help#integrations' },
      { label: 'Meta Lead Ads', href: '/help/integrations/meta-ads' }
    ],
    answer: 'Connect Meta Lead Ads to import leads from your Facebook and Instagram ad campaigns into your Clienter pipeline automatically. Available on the Pro and Ultra plans.',
    steps: [
      'Go to Leads → Integrations. You need to be an owner or admin.',
      'Pick Meta Lead Ads and continue with Facebook.',
      'Log in with the Facebook account that manages your Pages, and allow access to the ones you want.',
      'Switch on each Page whose leads you want.',
      'Under Routing, choose the stage and the person new leads go to.',
      'Send a test lead to check that it works.'
    ],
    sections: [
      {
        id: 'how-it-works',
        heading: 'How leads are imported',
        level: 2,
        content: 'When someone fills in a lead form on your Facebook or Instagram ad, the lead appears on your board within seconds, with the name, email, phone number, and answers from the form.',
        callout: { type: 'info', text: 'Meta Lead Ads integration is available on the Pro and Ultra plans.' }
      },
      {
        id: 'past-leads',
        heading: 'Importing past leads',
        level: 2,
        content: 'When you switch a Page on, choose how far back to import its leads: 7 days, 30 days, about 90 days, or none.'
      },
      {
        id: 'mapping',
        heading: 'Field mapping',
        level: 2,
        content: 'Standard fields are matched for you. Answers to your own questions are kept on the lead as extra fields. You can change the matching on the Fields tab.'
      },
      {
        id: 'permissions',
        heading: 'Required Facebook access',
        level: 2,
        content: 'Your Facebook account needs enough access to the Page to manage its ads. If a Page cannot be switched on, Clienter shows what is missing. If you manage ads for a client, ask them to give your account that access first.'
      }
    ],
    relatedLinks: [
      { title: 'IndiaMART setup', href: '/help/integrations/indiamart' },
      { title: 'Webhook integration guide', href: '/help/integrations/webhook' }
    ],
    relatedDocs: [
      { title: 'Integrations Overview', href: '/docs/integrations' },
      { title: 'Lead Management', href: '/docs/leads' }
    ]
  },

  'integrations/indiamart': {
    slug: 'integrations/indiamart',
    title: 'IndiaMART setup step-by-step',
    metaTitle: 'Connect IndiaMART to Clienter: Lead Import Guide [Pro/Ultra]',
    metaDescription: 'Step-by-step instructions to connect your IndiaMART seller account with Clienter on the Pro and Ultra plans. Enquiries land in your pipeline as leads.',
    category: 'Integrations',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Integrations', href: '/help#integrations' },
      { label: 'IndiaMART', href: '/help/integrations/indiamart' }
    ],
    answer: 'Connect your IndiaMART seller account to Clienter to import buyer inquiries into your pipeline automatically. Available on the Pro and Ultra plans.',
    steps: [
      'Go to Leads → Integrations. You need to be an owner or admin.',
      'Pick IndiaMART.',
      'Paste your CRM key from seller.indiamart.com, under Lead Manager → CRM API.',
      'Choose whether to bring in enquiries from the last 24 hours, 3 days, or 7 days.',
      'Create the connection.',
      'Under Routing, choose the stage and the person new leads go to.'
    ],
    sections: [
      {
        id: 'finding-api-key',
        heading: 'Finding your CRM key',
        level: 2,
        content: 'Log in at seller.indiamart.com and open Lead Manager → CRM API. Copy the key and paste it into Clienter.',
        callout: { type: 'warning', text: 'Keep your CRM key private. Anyone who has it can read your IndiaMART enquiries.' }
      },
      {
        id: 'instant-delivery',
        heading: 'Getting enquiries instantly',
        level: 2,
        content: 'Copy the Push URL from the Setup tab of the connection. In IndiaMART, open Lead Manager → Import/Export Leads → Push API and paste it there. You can use the Push URL together with the CRM key, or on its own.'
      },
      {
        id: 'what-imports',
        heading: 'What gets imported',
        level: 2,
        content: 'Each enquiry becomes a lead with the details IndiaMART shares: the buyer\'s name, phone number, email, city, the product they asked about, and their message.'
      },
      {
        id: 'sync-frequency',
        heading: 'How often it checks',
        level: 2,
        content: 'With the CRM key, Clienter checks about every 15 minutes, and you can press "Sync now". If the same phone number or email is already on your board, the new enquiry can be added to that lead as a note. You control this under Routing.'
      }
    ],
    relatedLinks: [
      { title: 'Meta Lead Ads setup', href: '/help/integrations/meta-ads' },
      { title: 'Webhook integration guide', href: '/help/integrations/webhook' }
    ],
    relatedDocs: [
      { title: 'Integrations Overview', href: '/docs/integrations' },
      { title: 'Lead Management', href: '/docs/leads' }
    ]
  },

  'integrations/webhook': {
    slug: 'integrations/webhook',
    title: 'Webhook integration guide',
    metaTitle: 'Webhook Guide: Send Leads to Clienter from Any Tool',
    metaDescription: 'Create a webhook URL in Clienter and send leads to it from Zapier, Make, a form builder or your own code. Setup, what to send, and how to keep it safe.',
    category: 'Integrations',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Integrations', href: '/help#integrations' },
      { label: 'Webhooks', href: '/help/integrations/webhook' }
    ],
    answer: 'A webhook is a private URL that turns data from other tools into leads in Clienter. Use it with form builders, landing pages, Zapier, Make, Pabbly, or your own code. It is available on the Pro and Ultra plans.',
    sections: [
      {
        id: 'incoming',
        heading: 'Setting it up',
        level: 2,
        content: 'An owner or admin creates the webhook. It is available on the Pro and Ultra plans.',
        steps: [
          'Go to Leads → Integrations.',
          'Pick Webhook and give it a name.',
          'Copy the URL from the Setup tab.',
          'Paste it into your form builder, Zapier, Make, Pabbly, or your own code.',
          'Under Routing, choose the stage and the person new leads go to.',
          'Send a test lead. It appears on your board and in the Activity tab.'
        ],
        callout: { type: 'tip', text: 'Create one webhook for each source, so you can see where your leads come from.' }
      },
      {
        id: 'payload',
        heading: 'What to send',
        level: 2,
        content: 'Send a POST request with JSON or form data that has at least one of name, email, phone, or message. For example: { "name": "Asha Rao", "email": "asha@example.com", "phone": "+919800000000" }. Other fields are kept on the lead as extra fields.'
      },
      {
        id: 'outgoing',
        heading: 'Can Clienter send webhooks to my systems?',
        level: 2,
        content: 'No. The webhook only receives leads. It does not send out events such as a paid invoice or a changed project.'
      },
      {
        id: 'security',
        heading: 'Keeping it safe',
        level: 2,
        content: 'The URL works like a password, so do not share it publicly. If it leaks, create a new one from the Setup tab, and the old one stops working right away. You can also require each request to be signed with a secret.',
        callout: { type: 'warning', text: 'After you create a new URL, update every tool that used the old one, or its leads will not arrive.' }
      }
    ],
    relatedLinks: [
      { title: 'Meta Lead Ads setup', href: '/help/integrations/meta-ads' },
      { title: 'IndiaMART setup', href: '/help/integrations/indiamart' }
    ],
    relatedDocs: [
      { title: 'Integrations Overview', href: '/docs/integrations' }
    ]
  },

  'integrations/review-badge': {
    slug: 'integrations/review-badge',
    title: 'How do I embed the review badge?',
    metaTitle: 'Embed the Clienter Review Badge on Your Website',
    metaDescription: 'Add the Clienter review badge to your website. Copy the code, paste it in, and show your star rating and review count to visitors.',
    category: 'Integrations',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Integrations', href: '/help#integrations' },
      { label: 'Review badge', href: '/help/integrations/review-badge' }
    ],
    answer: 'Copy the badge code from Settings → Organization and paste it into your website. It shows your average star rating and review count from Clienter, and it is available on every plan.',
    steps: [
      'Go to Settings → Organization, or to the Visibility & share tab of your business page.',
      'Find the reviews badge card.',
      'Copy the code.',
      'Paste it into your website\'s HTML where you want the badge to appear.'
    ],
    sections: [
      {
        id: 'customization',
        heading: 'What does it look like?',
        level: 2,
        content: 'There is one design: a small white badge with your star rating, your average score, and the number of reviews. It has no style or colour settings. Clicking it opens your public Clienter page.'
      },
      {
        id: 'updates',
        heading: 'When does it update?',
        level: 2,
        content: 'On its own. A new review can take an hour or so to show, because the numbers are cached for speed.'
      },
      {
        id: 'collecting-reviews',
        heading: 'Collecting reviews',
        level: 2,
        content: 'Reviews come from clients with portal access. Mark the project as Completed, open its Reviews card, and send the client the link. Every review counts towards the badge, and you cannot hide one.',
        callout: { type: 'tip', text: 'Ask while the project is fresh in the client\'s mind, on the day of handover or soon after.' }
      }
    ],
    relatedLinks: [
      { title: 'What can clients see on the portal?', href: '/help/portal/features' }
    ],
    relatedDocs: [
      { title: 'Client Portal Guide', href: '/docs/portal' },
      { title: 'Integrations Overview', href: '/docs/integrations' }
    ]
  },

  // ─── REFERRAL ────────────────────────────────────────────────────────
  'referral/how': {
    slug: 'referral/how',
    title: 'How does the partner program work?',
    metaTitle: 'Clienter Partner Program — Earn Recurring Commissions',
    metaDescription: 'Learn how the Clienter partner program works. Earn ₹40 per Pro referral or ₹160 per Ultra referral every month for up to 12 billing cycles.',
    category: 'Refer & Earn',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Refer & Earn', href: '/help#referral' },
      { label: 'How it works', href: '/help/referral/how' }
    ],
    answer: 'The Clienter partner program lets you earn recurring commissions by referring other freelancers and agencies. You earn ₹40 for every Pro referral and ₹160 for every Ultra referral — every month for up to 12 billing cycles per referral.',
    sections: [
      {
        id: 'how-it-works',
        heading: 'How it works',
        level: 2,
        content: 'Share your unique referral link with anyone who might benefit from Clienter. When they sign up using your link and subscribe to a paid plan, you start earning. The commission is credited each time the referred user\'s subscription renews, for up to 12 cycles.',
        steps: [
          'Go to Settings → Refer & Earn to find your unique referral link.',
          'Share the link via social media, email, your website, or directly.',
          'When someone signs up through your link and subscribes to Pro or Ultra, you earn a commission.',
          'Commissions are credited after each successful renewal — ₹40/month for Pro referrals, ₹160/month for Ultra referrals.',
          'You can earn up to 12 monthly commissions per referral.'
        ]
      },
      {
        id: 'earnings-math',
        heading: 'Potential earnings',
        level: 2,
        content: 'A single Pro referral earns you up to ₹480 over 12 months (₹40 × 12). A single Ultra referral earns you up to ₹1,920 over 12 months (₹160 × 12). There is no limit on the number of people you can refer — the more you share, the more you earn.',
        callout: { type: 'tip', text: 'Refer 10 Ultra users and you could earn up to ₹19,200 over 12 months — entirely passive income.' }
      },
      {
        id: 'rules',
        heading: 'Program rules',
        level: 2,
        content: 'Referrals must be genuine — self-referrals, fake accounts, and spam are not allowed and will result in disqualification. The referred user must subscribe through your link before any other referral link. Commissions stop if the referred user cancels their subscription.'
      }
    ],
    relatedLinks: [
      { title: 'How do I track my earnings?', href: '/help/referral/earnings' },
      { title: 'How do I withdraw my earnings?', href: '/help/referral/withdraw' }
    ],
    relatedDocs: [
      { title: 'Partner Program', href: '/docs/partner-program' }
    ]
  },

  'referral/earnings': {
    slug: 'referral/earnings',
    title: 'How do I track my earnings?',
    metaTitle: 'Track Referral Earnings — Clienter Partner Program',
    metaDescription: 'See how to track your Clienter referral earnings, when a commission is added, and when you can withdraw it.',
    category: 'Refer & Earn',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Refer & Earn', href: '/help#referral' },
      { label: 'Track earnings', href: '/help/referral/earnings' }
    ],
    answer: 'Track your referral earnings on the Refer & Earn page. It shows what is available to withdraw, what you have earned so far, and your referrals.',
    sections: [
      {
        id: 'dashboard',
        heading: 'Earnings dashboard',
        level: 2,
        content: 'The page shows what is available to withdraw, what you have earned so far, your referrals, and your past withdrawals.'
      },
      {
        id: 'statuses',
        heading: 'When a commission is added',
        level: 2,
        content: 'A commission is added when your referral\'s payment goes through. There is no holding period. You can withdraw once your balance reaches the minimum shown on the page.'
      }
    ],
    relatedLinks: [
      { title: 'How does the partner program work?', href: '/help/referral/how' },
      { title: 'How do I withdraw my earnings?', href: '/help/referral/withdraw' }
    ],
    relatedDocs: [
      { title: 'Partner Program', href: '/docs/partner-program' }
    ]
  },

  'referral/withdraw': {
    slug: 'referral/withdraw',
    title: 'How do I withdraw my earnings?',
    metaTitle: 'Withdraw Referral Earnings — Clienter Partner Program',
    metaDescription: 'Learn how to withdraw your Clienter referral earnings via UPI or bank transfer, including minimum withdrawal amounts and processing times.',
    category: 'Refer & Earn',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Refer & Earn', href: '/help#referral' },
      { label: 'Withdraw earnings', href: '/help/referral/withdraw' }
    ],
    answer: 'Once your available balance reaches the minimum withdrawal amount of ₹100, you can request a payout to your bank account or UPI.',
    steps: [
      'Go to Settings → Refer & Earn.',
      'Check that your confirmed balance meets the minimum withdrawal threshold.',
      'Click "Withdraw" and choose your payout method (UPI or bank transfer).',
      'Enter your UPI ID or bank account details.',
      'Confirm the withdrawal request.',
      'We send payouts by hand, usually within a week.'
    ],
    sections: [
      {
        id: 'methods',
        heading: 'Payout methods',
        level: 2,
        content: 'We support UPI (instant once processed) and bank transfer (NEFT/IMPS). Enter your details once and they\'re saved for future withdrawals. You can change your payout details at any time from the Refer & Earn settings.',
        callout: { type: 'info', text: 'International payouts are not currently supported for referral earnings. Withdrawals are available to Indian bank accounts and UPI IDs only.' }
      },
      {
        id: 'timeline',
        heading: 'Processing time',
        level: 2,
        content: 'Withdrawal requests are reviewed and paid by hand, usually within a week. You\'ll receive an email confirmation when the payout is sent. UPI transfers typically arrive the same day they\'re processed; bank transfers may take 1-2 additional days.'
      }
    ],
    relatedLinks: [
      { title: 'How do I track my earnings?', href: '/help/referral/earnings' },
      { title: 'How does the partner program work?', href: '/help/referral/how' }
    ],
    relatedDocs: [
      { title: 'Partner Program', href: '/docs/partner-program' }
    ]
  },

  // ─── SECURITY ────────────────────────────────────────────────────────
  'security/data': {
    slug: 'security/data',
    title: 'How is my data protected?',
    metaTitle: 'Data Protection & Security at Clienter',
    metaDescription: 'Learn how Clienter protects your data with encryption, secure infrastructure, access controls, and compliance with Indian data protection standards.',
    category: 'Security & Privacy',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Security & Privacy', href: '/help#security' },
      { label: 'Data protection', href: '/help/security/data' }
    ],
    answer: 'Clienter protects your data with industry-standard encryption, secure cloud infrastructure, strict access controls, and compliance with Indian data protection regulations. Your client data, invoices, and communications are safeguarded at every layer.',
    sections: [
      {
        id: 'infrastructure',
        heading: 'Secure infrastructure',
        level: 2,
        content: 'Clienter runs on Supabase and Vercel. Your data is stored in a database where every workspace is kept separate from the others by access rules.'
      },
      {
        id: 'encryption',
        heading: 'Encryption',
        level: 2,
        content: 'Everything sent between your browser and Clienter is encrypted with HTTPS. The encrypted vault goes further with end-to-end encryption (ECDH P-256 + AES-256-GCM), so that passwords, keys, and other secrets can only be decrypted by the people you share them with.'
      },
      {
        id: 'access',
        heading: 'Access controls',
        level: 2,
        content: 'Role-based access means team members only see what they need to. You can sign in with a password or a magic link, and turn on two-factor sign-in in Settings, under Account.',
        callout: { type: 'tip', text: 'Changing your password signs you out on every other device.' }
      },
      {
        id: 'compliance',
        heading: 'Compliance',
        level: 2,
        content: 'Clienter complies with India\'s Digital Personal Data Protection (DPDP) Act. You have full rights to access, correct, and delete your personal data. See our DPDP compliance article for details on your data rights.'
      }
    ],
    relatedLinks: [
      { title: 'What is E2E encryption?', href: '/help/security/encryption' },
      { title: 'DPDP compliance & data rights', href: '/help/security/dpdp' },
      { title: 'How do I request data deletion?', href: '/help/security/delete-data' }
    ],
    relatedDocs: [
      { title: 'Security Overview', href: '/docs/security' },
      { title: 'Privacy Policy', href: '/privacy' }
    ]
  },

  'security/encryption': {
    slug: 'security/encryption',
    title: 'What is E2E encryption?',
    metaTitle: 'End-to-End Encryption in Clienter — ECDH P-256 + AES-256-GCM',
    metaDescription: 'How Clienter\'s end-to-end encrypted vault uses ECDH P-256 and AES-256-GCM to protect your passwords, keys, and other secrets.',
    category: 'Security & Privacy',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Security & Privacy', href: '/help#security' },
      { label: 'E2E encryption', href: '/help/security/encryption' }
    ],
    answer: 'Clienter\'s encrypted vault uses end-to-end (E2E) encryption with ECDH P-256 for key exchange and AES-256-GCM for data encryption. This means secrets stored in the vault can only be decrypted by you and the people you explicitly share them with — not even Clienter can read them.',
    sections: [
      {
        id: 'how-it-works',
        heading: 'How it works',
        level: 2,
        content: 'When you store a secret in the encrypted vault, your browser generates a unique encryption key using the Elliptic Curve Diffie-Hellman (ECDH) protocol with the P-256 curve. The secret is encrypted locally in your browser using AES-256-GCM before it ever leaves your device. The encrypted data is then stored on our servers. To decrypt it, the recipient\'s browser uses their private key to derive the shared secret and decrypt the content.'
      },
      {
        id: 'what-it-means',
        heading: 'What this means for you',
        level: 2,
        content: 'Vault secrets are encrypted before they leave your browser. Your passphrase and unencrypted keys never reach our servers. Even if our servers were compromised, the attacker would only see encrypted data they cannot decrypt. Only you and people you explicitly share with can read the contents.',
        callout: { type: 'warning', text: 'If you forget your vault passphrase and have not saved your recovery code, vault contents cannot be recovered, not even by Clienter support. This is by design.' }
      },
      {
        id: 'vault-vs-regular',
        heading: 'Vault vs. regular storage',
        level: 2,
        content: 'Regular files in Clienter are not end-to-end encrypted, so Clienter can process them to provide features like previews. The vault is end-to-end encrypted and stores text secrets such as passwords, API keys, and tokens. It does not store files, so keep contracts and other documents in your regular Clienter files.'
      }
    ],
    relatedLinks: [
      { title: 'How is my data protected?', href: '/help/security/data' },
      { title: 'DPDP compliance & data rights', href: '/help/security/dpdp' }
    ],
    relatedDocs: [
      { title: 'Security Overview', href: '/docs/security' }
    ]
  },

  'security/dpdp': {
    slug: 'security/dpdp',
    title: 'DPDP compliance & data rights',
    metaTitle: 'DPDP Compliance — Your Data Rights at Clienter',
    metaDescription: 'Learn how Clienter complies with India\'s Digital Personal Data Protection Act and what rights you have over your personal data.',
    category: 'Security & Privacy',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Security & Privacy', href: '/help#security' },
      { label: 'DPDP compliance', href: '/help/security/dpdp' }
    ],
    answer: 'Clienter complies with India\'s Digital Personal Data Protection (DPDP) Act, 2023. As a user, you have the right to access, correct, and delete your personal data, and to know how it is being used.',
    sections: [
      {
        id: 'your-rights',
        heading: 'Your data rights',
        level: 2,
        content: 'Under the DPDP Act, you have the following rights: Right to access your personal data and know what we collect. Right to correction of inaccurate or incomplete data. Right to erasure — request deletion of your data. Right to grievance redressal — raise concerns about data handling. Right to nominate — appoint someone to exercise your rights on your behalf.'
      },
      {
        id: 'what-we-collect',
        heading: 'What data we collect',
        level: 2,
        content: 'Clienter collects your name, email address, phone number (optional), billing information, and usage data necessary to provide the service. For your clients, we store the data you enter: names, contact details, project information, and invoices. We do not sell personal data to third parties.',
        callout: { type: 'info', text: 'You are the data fiduciary for your clients\' data stored in Clienter. We act as a data processor on your behalf.' }
      },
      {
        id: 'exercising-rights',
        heading: 'Exercising your rights',
        level: 2,
        content: 'Send a request from Settings, under Account, or email support@clienter.co.in. We may need to verify your identity first. We acknowledge requests within 72 hours and aim to resolve them within 30 days. For data deletion, see the article linked below. You can reach our Grievance Officer at the same address.'
      }
    ],
    relatedLinks: [
      { title: 'How do I request data deletion?', href: '/help/security/delete-data' },
      { title: 'How is my data protected?', href: '/help/security/data' }
    ],
    relatedDocs: [
      { title: 'Privacy Policy', href: '/privacy' },
      { title: 'Terms of Service', href: '/terms' }
    ]
  },

  'security/delete-data': {
    slug: 'security/delete-data',
    title: 'How do I request data deletion?',
    metaTitle: 'Request Data Deletion — Clienter Help',
    metaDescription: 'Learn how to request complete deletion of your personal data from Clienter, including what gets deleted, timelines, and what to expect.',
    category: 'Security & Privacy',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Security & Privacy', href: '/help#security' },
      { label: 'Data deletion', href: '/help/security/delete-data' }
    ],
    answer: 'You can request complete deletion of your personal data at any time. This permanently removes your account and all associated data from Clienter\'s systems.',
    steps: [
      'If you are on a paid plan, cancel your subscription first. Deleting the account does not cancel it.',
      'Go to **Settings** and find **Delete Account**, or email support@clienter.co.in with the subject "Data Deletion Request."',
      'Enter your password and type "delete my account" to confirm.',
      'Your account closes straight away. Nothing is erased for 30 days, and you can restore it in that time.',
      'After 30 days the account can no longer be restored. We finish deleting or anonymizing your data within 90 days, except records we must keep by law.'
    ],
    sections: [
      {
        id: 'what-is-deleted',
        heading: 'What gets deleted',
        level: 2,
        content: 'Account deletion removes: your profile and login credentials, all client records you created, all invoices and payment records, all projects and tasks, all files and vault contents, team membership and payroll data, and referral program data. Encrypted vault contents are permanently destroyed since the encryption keys are deleted.',
        callout: { type: 'warning', text: 'After the 30-day window, deletion is permanent and cannot be reversed. Save any data you need before then.' }
      },
      {
        id: 'timeline',
        heading: 'Deletion timeline',
        level: 2,
        content: 'Your account closes as soon as you confirm. Your data is kept for 30 days so you can change your mind, and we email you a restore link. After 30 days the account can no longer be restored. We delete or irreversibly anonymize your data within 90 days, except records we must keep by law, such as billing and tax records.'
      },
      {
        id: 'partial',
        heading: 'Deleting specific data',
        level: 2,
        content: 'If you want to delete specific client records or files without deleting your entire account, you can do so from the app directly (delete clients, invoices, or files individually). For bulk deletion requests, email support@clienter.co.in specifying exactly what you want removed.'
      }
    ],
    relatedLinks: [
      { title: 'DPDP compliance & data rights', href: '/help/security/dpdp' },
      { title: 'How is my data protected?', href: '/help/security/data' }
    ],
    relatedDocs: [
      { title: 'Privacy Policy', href: '/privacy' }
    ]
  },

  // ─── MOBILE ──────────────────────────────────────────────────────────
  'mobile/install-android': {
    slug: 'mobile/install-android',
    title: 'How do I install on Android?',
    metaTitle: 'Install Clienter on Android — PWA Setup Guide',
    metaDescription: 'Install Clienter as a Progressive Web App on your Android device using Chrome. Get an app-like experience with home screen access and push notifications.',
    category: 'Mobile App',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Mobile App', href: '/help#mobile' },
      { label: 'Install on Android', href: '/help/mobile/install-android' }
    ],
    answer: 'Clienter is a Progressive Web App (PWA) — you install it directly from Chrome on your Android device. No app store needed. It works like a native app with its own icon, full-screen mode, and push notifications.',
    steps: [
      'Open Google Chrome on your Android device.',
      'Navigate to app.clienter.co.in and log in.',
      'Tap the three-dot menu (⋮) in the top-right corner of Chrome.',
      'Tap "Add to Home screen" or "Install app" (the wording varies by Chrome version).',
      'Confirm by tapping "Install" in the dialog.',
      'Clienter now appears on your home screen as a standalone app. Tap it to open.'
    ],
    sections: [
      {
        id: 'why-pwa',
        heading: 'Why a PWA?',
        level: 2,
        content: 'PWAs combine the best of web and native apps. Clienter as a PWA loads fast, works offline for recently viewed data, supports push notifications, and updates automatically — no app store downloads or manual updates needed.',
        callout: { type: 'tip', text: 'Pin Clienter to your home screen for instant one-tap access, just like a native app.' }
      },
      {
        id: 'requirements',
        heading: 'Requirements',
        level: 2,
        content: 'Android 8.0 or later with Google Chrome (version 80+). Other Chromium-based browsers (Edge, Brave, Samsung Internet) also support PWA installation, but Chrome provides the best experience.'
      }
    ],
    relatedLinks: [
      { title: 'How do I install on iPhone/iPad?', href: '/help/mobile/install-ios' },
      { title: 'How do I enable push notifications?', href: '/help/mobile/notifications' }
    ],
    relatedDocs: [
      { title: 'Getting Started', href: '/docs/getting-started' }
    ]
  },

  'mobile/install-ios': {
    slug: 'mobile/install-ios',
    title: 'How do I install on iPhone/iPad?',
    metaTitle: 'Install Clienter on iPhone & iPad — PWA Setup Guide',
    metaDescription: 'Install Clienter as a Progressive Web App on your iPhone or iPad using Safari. Get a full-screen app experience with home screen access.',
    category: 'Mobile App',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Mobile App', href: '/help#mobile' },
      { label: 'Install on iOS', href: '/help/mobile/install-ios' }
    ],
    answer: 'On iPhone and iPad, install Clienter as a PWA using Safari. It gets its own icon on your home screen and opens in full-screen mode like a native app.',
    steps: [
      'Open Safari on your iPhone or iPad (this only works in Safari, not Chrome or other browsers on iOS).',
      'Navigate to app.clienter.co.in and log in.',
      'Tap the Share button (the square with an upward arrow) at the bottom of the screen.',
      'Scroll down in the share sheet and tap "Add to Home Screen."',
      'Edit the name if you want (it defaults to "Clienter"), then tap "Add."',
      'Clienter now appears on your home screen. Tap it to open in full-screen mode.'
    ],
    sections: [
      {
        id: 'safari-only',
        heading: 'Why Safari only?',
        level: 2,
        content: 'Apple requires PWA installation to happen through Safari on iOS. Chrome, Firefox, and other browsers on iOS do not support the "Add to Home Screen" feature for PWAs. Once installed, the app runs independently of Safari.',
        callout: { type: 'warning', text: 'You must use Safari to install the PWA. Chrome on iOS does not support "Add to Home Screen" for web apps.' }
      },
      {
        id: 'notifications-ios',
        heading: 'Push notifications on iOS',
        level: 2,
        content: 'Push notifications for PWAs on iOS require iOS 16.4 or later. After installing Clienter to your home screen, open it and go to Settings → Notifications to enable push notifications. You\'ll see a system prompt to allow notifications — tap "Allow."'
      }
    ],
    relatedLinks: [
      { title: 'How do I install on Android?', href: '/help/mobile/install-android' },
      { title: 'How do I enable push notifications?', href: '/help/mobile/notifications' }
    ],
    relatedDocs: [
      { title: 'Getting Started', href: '/docs/getting-started' }
    ]
  },

  'mobile/notifications': {
    slug: 'mobile/notifications',
    title: 'How do I enable push notifications?',
    metaTitle: 'Enable Push Notifications — Clienter Mobile Help',
    metaDescription: 'Learn how to enable push notifications for Clienter on Android and iOS so you never miss a new lead, client message, or payment update.',
    category: 'Mobile App',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Mobile App', href: '/help#mobile' },
      { label: 'Push notifications', href: '/help/mobile/notifications' }
    ],
    answer: 'Push notifications alert you to new leads, client messages, payment updates, and task reminders. Enable them from within the Clienter app after installing it on your device.',
    steps: [
      'Open Clienter from your home screen (it must be installed as a PWA first).',
      'Go to Settings → Notifications.',
      'Toggle on the notification types you want: new leads, client messages, invoice payments, task reminders, etc.',
      'When prompted by your browser or OS, tap "Allow" to grant notification permission.',
      'You\'ll see a test notification confirming everything is working.'
    ],
    sections: [
      {
        id: 'android',
        heading: 'Android',
        level: 2,
        content: 'On Android, push notifications work immediately after you grant permission. If you don\'t see the permission prompt, go to your device Settings → Apps → Chrome (or your browser) → Notifications and make sure notifications are enabled for the browser.'
      },
      {
        id: 'ios',
        heading: 'iOS (iPhone/iPad)',
        level: 2,
        content: 'iOS requires version 16.4 or later for PWA push notifications. The app must be installed to your home screen via Safari (not just bookmarked). Open the installed app, enable notifications in Settings → Notifications, and allow the system prompt.',
        callout: { type: 'info', text: 'If you\'re on iOS 16.3 or earlier, push notifications are not available for PWAs. Update your device to iOS 16.4+ to enable this feature.' }
      },
      {
        id: 'desktop',
        heading: 'Desktop browser',
        level: 2,
        content: 'Push notifications also work on desktop browsers (Chrome, Edge, Firefox). When you visit app.clienter.co.in, you\'ll see a browser prompt asking to allow notifications. Click "Allow" to receive them even when Clienter is running in a background tab.'
      }
    ],
    relatedLinks: [
      { title: 'Push notifications not working', href: '/help/troubleshooting/push-not-working' },
      { title: 'How do I install on Android?', href: '/help/mobile/install-android' },
      { title: 'How do I install on iPhone/iPad?', href: '/help/mobile/install-ios' }
    ],
    relatedDocs: [
      { title: 'Getting Started', href: '/docs/getting-started' }
    ]
  },

  // ─── TROUBLESHOOTING ─────────────────────────────────────────────────
  'troubleshooting/payment-failed': {
    slug: 'troubleshooting/payment-failed',
    title: 'Payment not going through',
    metaTitle: 'Fix Payment Failures — Clienter Troubleshooting',
    metaDescription: 'Troubleshoot payment failures in Clienter. Common causes and step-by-step fixes for subscription payments, invoice payments, and client-facing payment issues.',
    category: 'Troubleshooting',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Troubleshooting', href: '/help#troubleshooting' },
      { label: 'Payment not going through', href: '/help/troubleshooting/payment-failed' }
    ],
    answer: 'Payment failures can happen for several reasons — insufficient funds, bank declines, expired cards, or network issues. Here\'s how to diagnose and fix the problem.' + SUPPORT_FOOTER,
    sections: [
      {
        id: 'symptoms',
        heading: 'Symptoms',
        level: 2,
        content: 'You see an error like "Payment failed," "Transaction declined," or "Unable to process payment" when trying to subscribe to a paid Clienter plan.'
      },
      {
        id: 'causes',
        heading: 'Common causes',
        level: 2,
        content: 'Insufficient balance in the linked bank account or card. Your bank declined the transaction (often due to international transaction limits or daily spending caps). Expired or cancelled credit/debit card. UPI app timeout — the payment request expired before approval. Network connectivity issues during the payment process.'
      },
      {
        id: 'fixes',
        heading: 'Step-by-step fixes',
        level: 2,
        content: 'Try these steps in order to resolve the issue:',
        steps: [
          'Check your bank account or card balance to ensure sufficient funds.',
          'If using UPI, make sure you approve the payment request within the timeout window (usually 5 minutes).',
          'Try a different payment method — switch between card, UPI, and net banking.',
          'If your bank declines the transaction, contact your bank to authorize it or increase your transaction limits.',
          'For international card payments (PayPal), ensure international transactions are enabled on your card.',
          'Clear your browser cache and try again, or use a different browser.',
          'If the problem persists, wait 30 minutes and retry — the payment gateway may be experiencing temporary issues.'
        ]
      },
    ],
    relatedLinks: [
      { title: 'I can\'t log in', href: '/help/troubleshooting/cant-login' }
    ],
    relatedDocs: [
      { title: 'Invoicing Guide', href: '/docs/invoicing' },
      { title: 'Plans & Pricing', href: '/pricing' }
    ]
  },

  'troubleshooting/push-not-working': {
    slug: 'troubleshooting/push-not-working',
    title: 'Push notifications not working',
    metaTitle: 'Fix Push Notifications — Clienter Troubleshooting',
    metaDescription: 'Not receiving push notifications from Clienter? Troubleshoot notification issues on Android, iOS, and desktop with this step-by-step guide.',
    category: 'Troubleshooting',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Troubleshooting', href: '/help#troubleshooting' },
      { label: 'Push notifications not working', href: '/help/troubleshooting/push-not-working' }
    ],
    answer: 'Push notifications may not work if permissions are blocked, the app isn\'t installed as a PWA, or your device settings override app-level preferences. Follow the steps below to fix it.' + SUPPORT_FOOTER,
    sections: [
      {
        id: 'symptoms',
        heading: 'Symptoms',
        level: 2,
        content: 'You don\'t receive any notifications from Clienter, or notifications stopped working after a device or browser update.'
      },
      {
        id: 'causes',
        heading: 'Common causes',
        level: 2,
        content: 'Notification permission denied in the browser or device settings. The app is open in a regular browser tab instead of the installed PWA. Battery saver or Do Not Disturb mode is active. On iOS, the device is running a version below 16.4. The browser\'s notification setting for Clienter is set to "Block."'
      },
      {
        id: 'fixes',
        heading: 'Step-by-step fixes',
        level: 2,
        content: 'Work through these steps:',
        steps: [
          'Make sure Clienter is installed as a PWA (added to your home screen), not just open in a browser tab.',
          'Open the Clienter app and go to Settings → Notifications — verify that the notification types you want are toggled on.',
          'Check your device\'s notification settings: on Android, go to Settings → Apps → Chrome → Notifications. On iOS, go to Settings → Notifications → Clienter.',
          'Disable Do Not Disturb and Battery Saver temporarily to test.',
          'On iOS, verify your device is running iOS 16.4 or later (Settings → General → About).',
          'In your browser, go to Settings → Site Settings → Notifications and make sure app.clienter.co.in is set to "Allow," not "Block."',
          'If all else fails, uninstall the PWA from your home screen, clear browser cache, and reinstall it.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'How do I enable push notifications?', href: '/help/mobile/notifications' },
      { title: 'How do I install on Android?', href: '/help/mobile/install-android' },
      { title: 'How do I install on iPhone/iPad?', href: '/help/mobile/install-ios' }
    ],
    relatedDocs: [
      { title: 'Getting Started', href: '/docs/getting-started' }
    ]
  },

  'troubleshooting/cant-login': {
    slug: 'troubleshooting/cant-login',
    title: "I can't log in",
    metaTitle: 'Can\'t Log In to Clienter — Troubleshooting Guide',
    metaDescription: 'Troubleshoot login issues with Clienter. Fix problems with magic links, forgotten passwords, account lockouts, and Google sign-in.',
    category: 'Troubleshooting',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Troubleshooting', href: '/help#troubleshooting' },
      { label: "Can't log in", href: '/help/troubleshooting/cant-login' }
    ],
    answer: 'Login problems are usually caused by expired magic links, incorrect credentials, or browser issues. Here\'s how to get back in.' + SUPPORT_FOOTER,
    sections: [
      {
        id: 'symptoms',
        heading: 'Symptoms',
        level: 2,
        content: 'You see "Invalid or expired link," "Incorrect email or password," or a blank screen when trying to log in at app.clienter.co.in.'
      },
      {
        id: 'causes',
        heading: 'Common causes',
        level: 2,
        content: 'Magic link expired (they\'re valid for 15 minutes). Clicking the magic link in a different browser than the one you requested it from. Incorrect email address or password. Browser cache or cookies interfering with the login flow. Account was removed from a workspace by an admin.'
      },
      {
        id: 'fixes',
        heading: 'Step-by-step fixes',
        level: 2,
        content: 'Try these steps:',
        steps: [
          'If using magic link: request a new one and click it within 15 minutes. Make sure you open it in the same browser you requested it from.',
          'Check your spam/junk folder for the magic link email.',
          'If using a password: double-check your email address and try resetting your password via the "Forgot password" link.',
          'If using Google sign-in: make sure you\'re signing in with the same Google account you registered with.',
          'Clear your browser\'s cache and cookies for app.clienter.co.in, then try again.',
          'Try an incognito/private window to rule out browser extensions interfering.',
          'If none of the above works, email support@clienter.co.in with the email address you registered with.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'My data is missing / page shows error', href: '/help/troubleshooting/missing-data' },
      { title: 'Payment not going through', href: '/help/troubleshooting/payment-failed' }
    ],
    relatedDocs: [
      { title: 'Getting Started', href: '/docs/getting-started' }
    ]
  },

  'troubleshooting/missing-data': {
    slug: 'troubleshooting/missing-data',
    title: 'My data is missing / page shows error',
    metaTitle: 'Missing Data or Page Errors — Clienter Troubleshooting',
    metaDescription: 'Troubleshoot missing data, blank pages, or error screens in Clienter. Step-by-step guide to resolve data display and loading issues.',
    category: 'Troubleshooting',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Troubleshooting', href: '/help#troubleshooting' },
      { label: 'Missing data', href: '/help/troubleshooting/missing-data' }
    ],
    answer: 'Missing data or error pages are usually caused by temporary network issues, stale cache, or permission changes. Your data is almost certainly safe — here\'s how to get it showing again.' + SUPPORT_FOOTER,
    sections: [
      {
        id: 'symptoms',
        heading: 'Symptoms',
        level: 2,
        content: 'A page shows "Something went wrong," a blank screen, clients or projects appear missing, or data that was there before is no longer visible.'
      },
      {
        id: 'causes',
        heading: 'Common causes',
        level: 2,
        content: 'Stale browser cache showing outdated data. Temporary network or server connectivity issues. Your role was changed and you no longer have access to certain data (Members only see assigned clients). A filter or search is active, hiding some records. The browser tab has been open for a long time without refreshing.'
      },
      {
        id: 'fixes',
        heading: 'Step-by-step fixes',
        level: 2,
        content: 'Try these steps:',
        steps: [
          'Hard-refresh the page: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac).',
          'Check if any filters or search terms are active on the page — clear them to see all records.',
          'Check your role: if you\'re a Member, you only see clients assigned to you. Ask an Admin if your assignments changed.',
          'Clear your browser cache for app.clienter.co.in and reload.',
          'Try a different browser or incognito window.',
          'Check status.clienter.co.in for any ongoing service incidents.',
          'If the issue persists, contact support@clienter.co.in with a screenshot of the error and the URL where it occurs.'
        ],
        callout: { type: 'info', text: 'Your data is not deleted when a page shows an error. Display issues are almost always temporary.' }
      }
    ],
    relatedLinks: [
      { title: "I can't log in", href: '/help/troubleshooting/cant-login' },
      { title: 'How is my data protected?', href: '/help/security/data' }
    ],
    relatedDocs: [
      { title: 'Security Overview', href: '/docs/security' }
    ]
  },

  'troubleshooting/portal-issues': {
    slug: 'troubleshooting/portal-issues',
    title: "Client can't access portal",
    metaTitle: 'Client Portal Access Issues — Clienter Troubleshooting',
    metaDescription: 'Troubleshoot client portal access problems. Fix issues with portal invites, magic links, login errors, and permission settings.',
    category: 'Troubleshooting',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Troubleshooting', href: '/help#troubleshooting' },
      { label: "Client can't access portal", href: '/help/troubleshooting/portal-issues' }
    ],
    answer: 'If your client can\'t access their portal, the issue is usually with the invite email, portal access settings, or the magic link. Here\'s how to fix it.' + SUPPORT_FOOTER,
    sections: [
      {
        id: 'symptoms',
        heading: 'Symptoms',
        level: 2,
        content: 'Your client says they never received the portal invite, the link doesn\'t work, they see an "Access denied" message, or the portal page is blank.'
      },
      {
        id: 'causes',
        heading: 'Common causes',
        level: 2,
        content: 'Portal access is not enabled for that client. The invite email went to spam. The magic link expired (15-minute validity). The client\'s email address is different from what you have on file. The client is trying to use a browser that doesn\'t support the portal (very old browsers).'
      },
      {
        id: 'fixes',
        heading: 'Step-by-step fixes',
        level: 2,
        content: 'Work through these:',
        steps: [
          'Go to the client\'s profile in Clienter and verify that "Portal Access" is toggled ON.',
          'Confirm the email address on file matches the email your client uses.',
          'Click "Resend Portal Invite" from the client\'s profile.',
          'Ask your client to check their spam/junk folder for the email from Clienter.',
          'If the magic link expired, they can request a new one from the portal login page using "Send me a login link."',
          'Ask the client to try a different browser (Chrome, Safari, Edge, or Firefox — latest versions).',
          'If all else fails, temporarily set a password for the client from their profile so they can log in directly.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'How does my client log in?', href: '/help/portal/client-login' },
      { title: 'How do I set up the portal?', href: '/help/portal/setup' }
    ],
    relatedDocs: [
      { title: 'Client Portal Guide', href: '/docs/portal' }
    ]
  },

  'troubleshooting/invoice-not-received': {
    slug: 'troubleshooting/invoice-not-received',
    title: "Client didn't receive invoice email",
    metaTitle: 'Invoice Email Not Received — Clienter Troubleshooting',
    metaDescription: 'Troubleshoot invoice delivery issues in Clienter. Fix problems with invoice emails not reaching your clients.',
    category: 'Troubleshooting',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Troubleshooting', href: '/help#troubleshooting' },
      { label: 'Invoice not received', href: '/help/troubleshooting/invoice-not-received' }
    ],
    answer: 'If your client says they didn\'t receive an invoice email, the issue is usually with the email address, spam filters, or the invoice not actually being sent. Here\'s how to fix it.' + SUPPORT_FOOTER,
    sections: [
      {
        id: 'symptoms',
        heading: 'Symptoms',
        level: 2,
        content: 'Your client reports they never received the invoice email, or you\'re unsure whether the invoice was actually sent.'
      },
      {
        id: 'causes',
        heading: 'Common causes',
        level: 2,
        content: 'The invoice was saved as a draft but never sent. The client\'s email address has a typo. The invoice email landed in the client\'s spam/junk folder. The client\'s email provider blocked the email.'
      },
      {
        id: 'fixes',
        heading: 'Step-by-step fixes',
        level: 2,
        content: 'Try these:',
        steps: [
          'Go to Invoices in your Clienter dashboard and check the invoice status. If it says "Draft," it was never sent — click "Send" to deliver it.',
          'Verify the client\'s email address in their profile. Even a small typo (like .con instead of .com) will prevent delivery.',
          'Ask your client to search their spam/junk folder for emails from Clienter.',
          'Ask your client to add noreply@clienter.co.in to their email contacts to prevent future filtering.',
          'Click "Resend" on the invoice to send a fresh copy.',
          'As a workaround, you can share the invoice payment link directly via WhatsApp or any messaging app — copy the link from the invoice details page.'
        ],
        callout: { type: 'tip', text: 'Copy the invoice payment link and share it via WhatsApp for a faster alternative to email.' }
      }
    ],
    relatedLinks: [
      { title: 'Payment not going through', href: '/help/troubleshooting/payment-failed' },
      { title: "Client can't access portal", href: '/help/troubleshooting/portal-issues' }
    ],
    relatedDocs: [
      { title: 'Invoicing Guide', href: '/docs/invoicing' }
    ]
  },

  'troubleshooting/calendar-not-syncing': {
    slug: 'troubleshooting/calendar-not-syncing',
    title: 'Google Calendar not syncing',
    metaTitle: 'Fix Google Calendar Sync Issues — Clienter Troubleshooting',
    metaDescription: 'Troubleshoot Google Calendar sync problems in Clienter. Fix issues with events not appearing, sync delays, and disconnected accounts.',
    category: 'Troubleshooting',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Troubleshooting', href: '/help#troubleshooting' },
      { label: 'Calendar not syncing', href: '/help/troubleshooting/calendar-not-syncing' }
    ],
    answer: 'If Google Calendar events aren\'t syncing to Clienter (or vice versa), the issue is usually with permissions, the connected account, or sync settings.' + SUPPORT_FOOTER,
    sections: [
      {
        id: 'symptoms',
        heading: 'Symptoms',
        level: 2,
        content: 'Google Calendar events do not appear in Clienter, a Clienter meeting is missing from Google Calendar, or sync stopped after it was working.'
      },
      {
        id: 'causes',
        heading: 'Common causes',
        level: 2,
        content: 'Access was removed in your Google Account, for example during a security checkup. The event is on a secondary or shared calendar, because Clienter only reads the main one. The event was added a few minutes ago, and Clienter reads new events about every 15 minutes. You changed a Clienter meeting in Google, which is not copied back.'
      },
      {
        id: 'fixes',
        heading: 'Step-by-step fixes',
        level: 2,
        content: 'Try these:',
        steps: [
          'Go to Settings → Integrations and look at the Google Calendar card.',
          'If it says reconnection is required, reconnect with the same Google account.',
          'Check that the right Google account is connected.',
          'Wait about 15 minutes for new Google events to appear.',
          'If a meeting shows "Sync failed", open it and retry.',
          'Check in your Google Account that Clienter still has access.',
          'If nothing helps, disconnect and connect again.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Google Calendar setup step-by-step', href: '/help/integrations/google-cal' }
    ],
    relatedDocs: [
      { title: 'Integrations Overview', href: '/docs/integrations' }
    ]
  }
}
