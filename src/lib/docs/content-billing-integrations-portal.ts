import type { DocPage } from './types'

export const BILLING_INTEGRATIONS_PORTAL_DOCS: Record<string, DocPage> = {
  // ─── BILLING ───────────────────────────────────────────────────────────────

  'billing': {
    slug: 'billing',
    title: 'Subscription & Billing',
    metaTitle: 'Subscription & Billing — Clienter Docs',
    metaDescription: 'Understand how Clienter billing works — plans, payment methods, invoices, upgrades, and account management for agencies and freelancers.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Billing', href: '/docs/billing' }
    ],
    sections: [
      {
        id: 'how-billing-works',
        heading: 'How Billing Works',
        level: 2,
        content: 'Clienter offers three plans: Free, Pro, and Ultra. Paid plans are billed monthly. Payments are processed through Razorpay for users in India (UPI AutoPay, cards, netbanking) and PayPal for users elsewhere. Your subscription renews automatically each month. You can upgrade or cancel at any time from your billing settings.',
        callout: { type: 'info', text: 'Clienter never charges hidden fees. The price of each plan is listed on the pricing page.' }
      },
      {
        id: 'invoices',
        heading: 'Invoices & Receipts',
        level: 2,
        content: 'Your billing page lists your subscription charges with the date, plan, amount, and status, and you can download the history as a PDF. Subscriptions paid through PayPal are charged in USD.',
        steps: [
          'Open app.clienter.co.in and go to Settings → Billing.',
          'Scroll to Payment history to see your recent charges.',
          'Open the menu next to Payment history and choose Download PDF.'
        ]
      },
      {
        id: 'billing-cycle',
        heading: 'Billing Cycle & Plan Changes',
        level: 2,
        content: 'When you upgrade, the new plan starts straight away on its own monthly subscription at the full monthly price, and your old subscription is cancelled. When you cancel, your current plan stays active until the end of the period you have paid for, then your account moves to Free. Payments already made are not refunded for unused days.',
        callout: { type: 'tip', text: 'Upgrading from Free to Pro or Ultra takes effect immediately — you get instant access to all the features of the new plan.' }
      },
      {
        id: 'failed-payments',
        heading: 'Failed Payments',
        level: 3,
        content: 'If a renewal payment fails, the payment provider retries it automatically and we email you. If the charge still does not go through, your account moves to the Free plan once your paid period has ended. Nothing is deleted. See the Grace Period page for what happens to records above the Free limits.',
        callout: { type: 'warning', text: 'Check that your card or UPI mandate is active and has enough balance. If the charge keeps failing, contact support@clienter.co.in.' }
      }
    ],
    faqs: [
      { q: 'Is there a yearly plan?', a: 'No. Clienter is billed monthly only.' },
      { q: 'Can I get a refund?', a: 'Payments already made are non-refundable, but you can cancel anytime to stop future charges and keep your plan until the end of the paid period. If you were charged twice or by mistake, contact us within 7 days of the charge. The Refund & Cancellation Policy has the details.' },
      { q: 'Do I need a credit card for the Free plan?', a: 'No. The Free plan requires no payment method at all.' }
    ],
    relatedLinks: [
      { title: 'Compare Plans', href: '/docs/billing/plans' },
      { title: 'Payment Methods', href: '/docs/billing/payment-methods' },
      { title: 'Upgrade Your Plan', href: '/docs/billing/upgrade' },
      { title: 'Manage Subscription', href: '/docs/billing/manage' }
    ]
  },

  'billing/plans': {
    slug: 'billing/plans',
    title: 'Plan Comparison',
    metaTitle: 'Free vs Pro vs Ultra — Clienter Plan Comparison',
    metaDescription: 'Compare the Clienter Free, Pro, and Ultra plans: what every plan includes, what Pro and Ultra add, and how to choose the right one for your business.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Billing', href: '/docs/billing' },
      { label: 'Plans', href: '/docs/billing/plans' }
    ],
    sections: [
      {
        id: 'plan-overview',
        heading: 'Plan Overview',
        level: 2,
        content: 'Clienter has three plans designed to grow with your business. The Free plan lets you try the platform with real work, with no trial timer and no credit card. Pro raises the limits and adds automation such as lead integrations, invoice reminders, and retainer auto-invoicing. Ultra is built for agencies that need the highest limits, payroll, and white-label branding.'
      },
      {
        id: 'feature-matrix',
        heading: 'What Each Plan Includes',
        level: 2,
        content: 'Every plan includes clients, projects, leads, documents, invoicing, the client portal, Google Calendar and Meet, lead follow-up reminders, and the AI Quote Builder. Pro and Ultra add lead integrations (Meta Lead Ads, IndiaMART, webhooks), invoice payment reminders, retainer auto-invoicing, MCP access for AI assistants, and a client portal without the "Powered by Clienter" line. Ultra adds team payroll, white-label branding, and your own domain for the client portal. Support is community-based on Free, by email on Pro, and priority on Ultra. The number of clients, projects, teammates, active leads, portal clients, and the storage you get also grow with each plan. See the pricing page for the current limits.'
      },
      {
        id: 'pricing',
        heading: 'Pricing',
        level: 2,
        content: '**Free**: ₹0 forever. **Pro**: ₹399/month (international: $19/month via PayPal). **Ultra**: ₹799/month (international: $39/month via PayPal).',
      },
      {
        id: 'which-plan',
        heading: 'Which Plan Is Right for You?',
        level: 2,
        content: 'Choose **Free** if you are just starting out and have a handful of clients. Choose **Pro** if you have outgrown the Free limits or want lead integrations, invoice reminders, and retainer auto-invoicing. Choose **Ultra** if you run an agency that needs the highest limits, team payroll, white-label branding, or a client portal on your own domain.',
        callout: { type: 'tip', text: 'You can start on Free and upgrade anytime. Your data carries over — nothing is lost when you switch plans.' }
      }
    ],
    faqs: [
      { q: 'What happens to my data if I downgrade?', a: 'Your data is never deleted. If you move to Free with more records than it allows, you keep full editing for 7 days, then the records above the limit become read-only. See the Grace Period docs for details.' },
      { q: 'Can I switch plans mid-month?', a: 'You can upgrade at any time and the new plan starts immediately at its full monthly price. There is no direct switch from Ultra to Pro. To move down, cancel and your account goes to Free when the paid period ends.' },
      { q: 'What price applies if I cancel and come back later?', a: 'You pay the price listed on the pricing page at the time you subscribe again.' }
    ],
    relatedLinks: [
      { title: 'Pricing', href: '/pricing' },
      { title: 'Upgrade Your Plan', href: '/docs/billing/upgrade' },
      { title: 'Grace Period & Read-Only', href: '/docs/billing/grace-period' },
      { title: 'Payment Methods', href: '/docs/billing/payment-methods' }
    ]
  },

  'billing/upgrade': {
    slug: 'billing/upgrade',
    title: 'How to Upgrade Your Plan',
    metaTitle: 'Upgrade Your Clienter Plan — Step-by-Step Guide',
    metaDescription: 'Learn how to upgrade from Clienter Free to Pro or Ultra: how to pay, when the new plan starts, how billing works, and what happens to your data.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Billing', href: '/docs/billing' },
      { label: 'Upgrade', href: '/docs/billing/upgrade' }
    ],
    sections: [
      {
        id: 'before-you-upgrade',
        heading: 'Before You Upgrade',
        level: 2,
        content: 'Upgrading unlocks higher limits and new features instantly. Your existing data — clients, projects, invoices, files — stays exactly as it is. There is no migration step and no downtime.',
        callout: { type: 'info', text: 'If you are on the Free plan, you do not need to add a payment method beforehand. The upgrade flow will prompt you to set one up.' }
      },
      {
        id: 'upgrade-steps',
        heading: 'Upgrade Steps',
        level: 2,
        content: 'Follow these steps to upgrade your Clienter plan.',
        steps: [
          'Log in to app.clienter.co.in.',
          'Go to Settings → Billing.',
          'Click "Upgrade Plan" next to the plan you want.',
          'If you are in India, choose your payment method — UPI AutoPay, debit/credit card, or netbanking. International users will be redirected to PayPal.',
          'Complete the payment. Your new plan is active immediately.',
          'You will receive a confirmation email.'
        ]
      },
      {
        id: 'proration',
        heading: 'How Upgrades Are Billed',
        level: 3,
        content: 'Upgrading starts a new monthly subscription at the full price of the new plan. Once that payment is confirmed, your old subscription is cancelled. Unused days on the old plan are not credited, so if you want to use up a paid month first, upgrade near your renewal date.',
      },
      {
        id: 'upgrade-confirmation',
        heading: 'Confirming Your Upgrade',
        level: 3,
        content: 'After a successful upgrade, the Settings → Billing page shows your new plan name and next billing date. A confirmation email is sent to your registered address within a few minutes. If the page still shows your old plan after five minutes, try logging out and back in, or contact support@clienter.co.in.'
      }
    ],
    relatedLinks: [
      { title: 'Compare Plans', href: '/docs/billing/plans' },
      { title: 'Payment Methods', href: '/docs/billing/payment-methods' },
      { title: 'Manage Subscription', href: '/docs/billing/manage' }
    ]
  },

  'billing/payment-methods': {
    slug: 'billing/payment-methods',
    title: 'Payment Methods',
    metaTitle: 'Accepted Payment Methods — Clienter Billing',
    metaDescription: 'Clienter accepts UPI AutoPay, credit/debit cards, and netbanking via Razorpay for India, and PayPal for international users.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Billing', href: '/docs/billing' },
      { label: 'Payment Methods', href: '/docs/billing/payment-methods' }
    ],
    sections: [
      {
        id: 'india-payments',
        heading: 'Payments in India (Razorpay)',
        level: 2,
        content: 'All Indian payments are processed securely through Razorpay. Clienter supports three payment methods for Indian users: UPI AutoPay, debit and credit cards (Visa, Mastercard, RuPay), and netbanking from all major banks. UPI AutoPay sets up a recurring mandate so renewals happen automatically without manual approval each month.',
        callout: { type: 'tip', text: 'UPI AutoPay is the fastest way to subscribe — no card details needed, and renewals are seamless.' }
      },
      {
        id: 'international-payments',
        heading: 'International Payments (PayPal)',
        level: 2,
        content: 'Users outside India pay via PayPal in USD. During checkout you are redirected to PayPal to authorize the subscription. PayPal handles recurring billing automatically. Pro is $19/month and Ultra is $39/month.',
        callout: { type: 'info', text: 'PayPal supports payments from credit cards, debit cards, and PayPal balance. You do not need a PayPal account — guest checkout via card is available in most countries.' }
      },
      {
        id: 'update-payment-method',
        heading: 'Updating Your Payment Method',
        level: 2,
        content: 'Your payment method is tied to your subscription. UPI and card mandates are managed with Razorpay, and PayPal subscriptions are managed in your PayPal account. A workspace that has subscribed through one provider stays with it, so contact support@clienter.co.in if you need to switch.'
      },
      {
        id: 'payment-security',
        heading: 'Payment Security',
        level: 3,
        content: 'Clienter never stores your card numbers or bank credentials on its servers. All payment data is handled by Razorpay (PCI-DSS Level 1 compliant) and PayPal. Razorpay tokenizes card details, meaning even Clienter cannot access your full card number after the initial transaction.'
      }
    ],
    faqs: [
      { q: 'Can I pay with a debit card?', a: 'Yes. Indian debit cards (Visa, Mastercard, RuPay) are fully supported via Razorpay.' },
      { q: 'Is there a currency conversion fee?', a: 'Clienter does not charge any conversion fee. However, your bank or PayPal may apply their own foreign exchange markup.' },
      { q: 'Can I use Google Pay or PhonePe?', a: 'Yes, through the UPI AutoPay option. When you select UPI, you can use any UPI-enabled app including Google Pay, PhonePe, Paytm, and others.' }
    ],
    relatedLinks: [
      { title: 'Upgrade Your Plan', href: '/docs/billing/upgrade' },
      { title: 'Manage Subscription', href: '/docs/billing/manage' },
      { title: 'Billing Overview', href: '/docs/billing' }
    ]
  },

  'billing/manage': {
    slug: 'billing/manage',
    title: 'Managing Your Subscription',
    metaTitle: 'Manage Your Clienter Subscription — Billing Settings',
    metaDescription: 'Learn how to manage your Clienter subscription: upgrade your plan, view your payment history, cancel, and what happens to your data afterwards.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Billing', href: '/docs/billing' },
      { label: 'Manage', href: '/docs/billing/manage' }
    ],
    sections: [
      {
        id: 'billing-dashboard',
        heading: 'Your Billing Dashboard',
        level: 2,
        content: 'The billing page shows your current plan, next billing date, and payment history. From here you can upgrade your plan or cancel your subscription.'
      },
      {
        id: 'change-plan',
        heading: 'Changing Your Plan',
        level: 2,
        content: 'You can move up from Free to Pro or Ultra, or from Pro to Ultra, at any time. The new plan starts immediately at its full monthly price. There is no direct switch from Ultra to Pro. To move down, cancel your subscription: you keep your current plan until the paid period ends, then your account moves to Free and you can subscribe to Pro.',
        steps: [
          'Go to Settings → Billing.',
          'Choose the higher plan you want.',
          'Complete the payment. The new plan is active immediately.'
        ]
      },
      {
        id: 'cancel-subscription',
        heading: 'Cancelling Your Subscription',
        level: 2,
        content: 'You can cancel your paid subscription at any time. When you cancel, your current plan stays active until the end of the billing period. After that, your account reverts to the Free plan. Your data is not deleted. If you are above the Free limits, you keep full editing for 7 days, then the excess records become read-only.',
        steps: [
          'Go to Settings → Billing.',
          'Click "Cancel Subscription".',
          'Confirm the cancellation. You will be asked for a brief reason (optional).',
          'Your plan remains active until the current period ends.'
        ],
        callout: { type: 'warning', text: 'Cancelling does not delete your data. To permanently delete your account and all data, see the Delete Account page.' }
      },
    ],
    faqs: [
      { q: 'Will I lose my data if I cancel?', a: 'No. Your data stays on Clienter. You revert to the Free plan, and after a 7-day grace period the records beyond the Free limits become read-only. You can still view, export, and delete them.' },
      { q: 'Can I pause my subscription instead of cancelling?', a: 'Pausing is not available yet. You can cancel and resubscribe later — your data will still be there.' }
    ],
    relatedLinks: [
      { title: 'Grace Period & Read-Only', href: '/docs/billing/grace-period' },
      { title: 'Delete Your Account', href: '/docs/billing/delete-account' },
      { title: 'Payment Methods', href: '/docs/billing/payment-methods' }
    ]
  },

  'billing/grace-period': {
    slug: 'billing/grace-period',
    title: 'Downgrade Grace Period & Read-Only Records',
    metaTitle: 'Downgrade Grace Period — Clienter Billing',
    metaDescription: 'What happens when your paid Clienter plan ends: the 7-day grace period, which records become read-only, and how to get full editing back.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Billing', href: '/docs/billing' },
      { label: 'Grace Period', href: '/docs/billing/grace-period' }
    ],
    sections: [
      {
        id: 'what-happens-on-downgrade',
        heading: 'What Happens When You Downgrade',
        level: 2,
        content: 'When a paid plan ends, whether you cancelled or a payment failed, your account moves to Free and nothing is deleted. After a short grace period, clients, projects, leads, and team members above the Free limits become read-only. You can still view, export, and delete those records, but you cannot edit them or add new ones while you are over the limit.',
        callout: { type: 'info', text: 'Your oldest records are the ones that stay editable, up to the Free limit. The newer records above the limit become read-only.' }
      },
      {
        id: 'grace-period-details',
        heading: 'The Grace Period',
        level: 2,
        content: 'When your paid plan ends, you get a 7-day grace period during which all your records stay fully editable. Use it to export data, wrap up active projects, or resubscribe. After that, the records above the Free limits become read-only. If you are within the Free limits, nothing changes.',
        steps: [
          'Your paid plan ends and your account moves to Free.',
          'Days 1 to 7: full editing on all records. A banner and reminder emails tell you how long is left.',
          'After day 7: records above the Free limits become read-only.'
        ]
      },
      {
        id: 'read-only-behavior',
        heading: 'How Read-Only Records Work',
        level: 3,
        content: 'Read-only records are fully visible. You can view, export, and delete them, but you cannot edit them. Deleting records you no longer need brings you back under the Free limits.'
      },
      {
        id: 'restore-access',
        heading: 'Restoring Full Access',
        level: 2,
        content: 'To edit all your records again, subscribe to a plan that covers your usage. It takes effect immediately and every record becomes editable again. You can also delete records you no longer need until you are within the Free limits.',
      }
    ],
    relatedLinks: [
      { title: 'Compare Plans', href: '/docs/billing/plans' },
      { title: 'Manage Subscription', href: '/docs/billing/manage' },
      { title: 'Delete Your Account', href: '/docs/billing/delete-account' }
    ]
  },

  'billing/delete-account': {
    slug: 'billing/delete-account',
    title: 'Deleting Your Account',
    metaTitle: 'Delete Your Clienter Account — 30-Day Recovery Window',
    metaDescription: 'How to delete your Clienter account permanently — 30-day soft delete, data recovery, and what happens to your clients and team.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Billing', href: '/docs/billing' },
      { label: 'Delete Account', href: '/docs/billing/delete-account' }
    ],
    sections: [
      {
        id: 'before-deleting',
        heading: 'Before You Delete',
        level: 2,
        content: 'Deleting your account is permanent after the recovery window. Before proceeding, consider whether moving to the Free plan would meet your needs — your data stays intact on the Free plan. If you do want to delete, make sure to export any data you need first.',
        callout: { type: 'warning', text: 'Account deletion removes all your data — clients, projects, invoices, files, messages, portal configurations, and team members. This cannot be undone after the 30-day recovery window.' }
      },
      {
        id: 'delete-steps',
        heading: 'How to Delete Your Account',
        level: 2,
        content: 'Follow these steps to initiate account deletion.',
        steps: [
          'Go to Settings → Account → Danger Zone.',
          'Click "Delete My Account".',
          'Enter your password to confirm.',
          'Optionally provide a reason for leaving (helps us improve).',
          'Click "Confirm Deletion". Your account enters the 30-day soft-delete period.'
        ]
      },
      {
        id: 'soft-delete-period',
        heading: '30-Day Soft Delete & Recovery',
        level: 2,
        content: 'After you confirm deletion, your account enters a 30-day soft-delete period. During this time, your account is closed for you and everyone on your team. However, all data is preserved on our servers. If you change your mind, use the restore link in the confirmation email, or sign in and choose Restore my account. After 30 days, all data is permanently and irreversibly deleted.',
        callout: { type: 'info', text: 'Deleting your account does not cancel a paid subscription. Cancel it yourself first, otherwise an active UPI or card mandate can keep charging you.' }
      },
      {
        id: 'what-gets-deleted',
        heading: 'What Gets Deleted',
        level: 3,
        content: 'After the 30-day window we delete your clients, projects, tasks, invoices, files, messages, client portals, team members, integration connections, and login. This cannot be undone. Everything is deleted or irreversibly anonymized within 90 days, except records we must keep by law, such as billing and tax records.'
      },
      {
        id: 'export-before-delete',
        heading: 'Exporting Your Data First',
        level: 3,
        content: 'Before you delete your account, you can ask for a machine-readable copy of your data. Go to Settings, open Account, and choose "Export my data" in the privacy section. Our team handles the request, so wait for your copy before you delete the account.'
      }
    ],
    faqs: [
      { q: 'Can I recover my account after 30 days?', a: 'No. After the 30-day soft-delete period, all data is permanently deleted and cannot be recovered.' },
      { q: 'What happens to my clients\' portal access?', a: 'Client portals go offline immediately when you initiate deletion. If you recover your account within 30 days, portals are restored.' },
      { q: 'Do I get a refund when I delete my account?', a: 'If you delete mid-billing-cycle, no prorated refund is issued. Cancel your subscription first and wait for the cycle to end, then delete.' }
    ],
    relatedLinks: [
      { title: 'Manage Subscription', href: '/docs/billing/manage' },
      { title: 'Grace Period', href: '/docs/billing/grace-period' },
      { title: 'Billing Overview', href: '/docs/billing' }
    ]
  },

  // ─── INTEGRATIONS ──────────────────────────────────────────────────────────

  'integrations': {
    slug: 'integrations',
    title: 'Integrations Overview',
    metaTitle: 'Integrations — Clienter Docs',
    metaDescription: 'Connect Clienter with Google Calendar, Meta Lead Ads, IndiaMART, webhooks, and more — bring leads in automatically and keep your workflow in sync.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Integrations', href: '/docs/integrations' }
    ],
    sections: [
      {
        id: 'why-integrate',
        heading: 'Why Integrations Matter',
        level: 2,
        content: 'Integrations let Clienter fit into the tools you already use. Instead of copying leads from Facebook or manually syncing your calendar, integrations automate these handoffs so you spend less time on data entry and more time on actual work.'
      },
      {
        id: 'available-integrations',
        heading: 'Available Integrations',
        level: 2,
        content: 'Google Calendar & Meet (all plans): put meetings on your calendar and create Google Meet links from Clienter. Meta Lead Ads (Pro and Ultra): bring in leads from your Facebook and Instagram ads. IndiaMART (Pro and Ultra): bring in buyer enquiries. Webhooks (Pro and Ultra): receive leads from Zapier, Make, Pabbly, or any tool that can send a web request. Website contact form (Pro and Ultra): copy every enquiry from the form already on your site. Google Ads lead forms, WhatsApp Business, and Instagram messages can also be connected as lead sources on Pro and Ultra. Review Badge (all plans): show your Clienter rating on your website.'
      },
      {
        id: 'managing-integrations',
        heading: 'Managing Integrations',
        level: 2,
        content: 'Lead sources are managed from Leads → Integrations, by an owner or admin. Google Calendar is under Settings → Integrations. The review badge is in Settings and on your business page. You can pause a lead source and resume it later with its settings kept. Disconnecting removes the connection, but the leads it brought in stay on your board.',
        callout: { type: 'info', text: 'Integration availability depends on your plan. Features marked with a plan badge require that plan or higher.' }
      }
    ],
    relatedLinks: [
      { title: 'Google Calendar & Meet', href: '/docs/integrations/google' },
      { title: 'Meta Lead Ads', href: '/docs/integrations/meta-ads' },
      { title: 'IndiaMART', href: '/docs/integrations/indiamart' },
      { title: 'Webhooks', href: '/docs/integrations/webhook' },
      { title: 'Contact Form', href: '/docs/integrations/contact-form' },
      { title: 'Review Badge', href: '/docs/integrations/review-badge' }
    ]
  },

  'integrations/google': {
    slug: 'integrations/google',
    title: 'Google Calendar & Meet',
    metaTitle: 'Google Integration: Calendar & Meet Setup',
    metaDescription: 'Connect Google Calendar and Google Meet to Clienter. Meetings go on your calendar with a Meet link, and your Google events show in Clienter.',
    planBadge: 'Free',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Integrations', href: '/docs/integrations' },
      { label: 'Google Calendar & Meet', href: '/docs/integrations/google' }
    ],
    sections: [
      {
        id: 'what-it-does',
        heading: 'What This Integration Does',
        level: 2,
        content: 'Connect Google Calendar and the meetings you create in Clienter are added to your Google Calendar, with a Google Meet link if you want one. Events from your Google Calendar also show up in Clienter, so you can see your whole schedule in one place.',
        planBadge: 'Free'
      },
      {
        id: 'connect-google',
        heading: 'Connecting Your Google Account',
        level: 2,
        content: 'The workspace owner connects the calendar.',
        steps: [
          'Go to Settings → Integrations.',
          'Find Google Calendar, tick the consent box, and connect.',
          'Sign in with the Google account whose calendar you want to use.',
          'Allow access to calendar events.',
          'You are sent back to Clienter, and the card shows the connected account.'
        ],
        callout: { type: 'info', text: 'Clienter never sees your Google password. You can remove access at any time from Clienter or from your Google Account.' }
      },
      {
        id: 'scheduling-meetings',
        heading: 'Scheduling Meetings',
        level: 2,
        content: 'Create a meeting from the Meetings page. Pick a client and a project if it belongs to one, choose the date and time, and add the email addresses of the people attending. Leave the Google Meet option on to get a video link. Google emails the invite to everyone you added.',
        callout: { type: 'tip', text: 'Teammates do not need to connect anything. Add their email to the meeting and Google sends them the invite.' }
      },
      {
        id: 'sync-behavior',
        heading: 'How Sync Works',
        level: 3,
        content: 'Meetings you create, edit, or cancel in Clienter are updated in Google Calendar. In the other direction, Clienter reads events from your Google Calendar about every 15 minutes and shows them as read-only entries that only you can see. If an event is cancelled in Google, its entry is removed from Clienter. Change a Clienter meeting in Clienter, because edits made to it in Google are not copied back.'
      }
    ],
    faqs: [
      { q: 'Can I connect multiple Google accounts?', a: 'No. The workspace owner connects one Google account.' },
      { q: 'Can I choose which calendar is used?', a: 'No. Clienter uses the main calendar of the account you connect.' }
    ],
    relatedLinks: [
      { title: 'Integrations Overview', href: '/docs/integrations' },
      { title: 'Client Portal Features', href: '/docs/portal/features' },
      { title: 'Compare Plans', href: '/docs/billing/plans' }
    ]
  },

  'integrations/meta-ads': {
    slug: 'integrations/meta-ads',
    title: 'Meta Lead Ads Integration',
    metaTitle: 'Meta Lead Ads (Facebook & Instagram) — Clienter Integration',
    metaDescription: 'Import leads from Facebook and Instagram Lead Ads into your Clienter pipeline automatically. Available on the Pro and Ultra plans.',
    planBadge: 'Pro',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Integrations', href: '/docs/integrations' },
      { label: 'Meta Lead Ads', href: '/docs/integrations/meta-ads' }
    ],
    sections: [
      {
        id: 'overview',
        heading: 'What Meta Lead Ads Integration Does',
        level: 2,
        content: 'When someone fills in a lead form on your Facebook or Instagram ad, a new lead appears on your board in Clienter within seconds. No CSV downloads and no copy-pasting. Available on Pro and Ultra.',
        planBadge: 'Pro'
      },
      {
        id: 'setup',
        heading: 'Setting Up Meta Lead Ads',
        level: 2,
        content: 'An owner or admin of the workspace connects the account.',
        steps: [
          'Go to Leads → Integrations.',
          'Pick Meta Lead Ads and continue with Facebook.',
          'Sign in with the Facebook account that manages your Pages, and allow access to the Pages you want.',
          'Switch on each Page whose leads you want.',
          'Choose how far back to import past leads for that Page, or none.',
          'Under Routing, choose the stage and the person new leads go to. Each form can have its own.',
          'Send a test lead to check that it works.'
        ],
        callout: { type: 'warning', text: 'Your Facebook account needs enough access to the Page to manage its ads. If a Page cannot be switched on, Clienter tells you which access is missing.' }
      },
      {
        id: 'lead-mapping',
        heading: 'Field Mapping',
        level: 2,
        content: 'Name, email, phone, and company are matched automatically. Answers to your own questions are kept on the lead as extra fields. You can change what goes where on the Fields tab of the connection.'
      },
      {
        id: 'repeat-leads',
        heading: 'When the Same Person Enquires Again',
        level: 3,
        content: 'If a lead with the same email or phone number is already on your board, Clienter can add a note to that lead instead of creating a second one. You can turn this on or off under Routing.'
      },
      {
        id: 'troubleshooting',
        heading: 'Troubleshooting',
        level: 3,
        content: 'If leads are not arriving, open the connection in Leads → Integrations. Check that the Page is switched on and that the connection does not ask you to reconnect. The Activity tab lists every lead received and any error, and you can retry the ones that failed. If you added a new Page or form, press Refresh Pages.',
        callout: { type: 'tip', text: 'Use "Send test lead" to check the connection without spending on an ad.' }
      }
    ],
    faqs: [
      { q: 'Does this work with Instagram Lead Ads too?', a: 'Yes. Lead forms shown on Instagram belong to your Facebook Page, so they come in the same way.' },
      { q: 'Can I import historical leads?', a: 'Yes. When you switch a Page on, you can import its leads from up to about the last 90 days.' },
      { q: 'What happens if my plan ends?', a: 'New leads are held rather than lost. You can release them to your board after you upgrade again.' }
    ],
    relatedLinks: [
      { title: 'IndiaMART Integration', href: '/docs/integrations/indiamart' },
      { title: 'Webhook Integration', href: '/docs/integrations/webhook' },
      { title: 'Integrations Overview', href: '/docs/integrations' }
    ]
  },

  'integrations/indiamart': {
    slug: 'integrations/indiamart',
    title: 'IndiaMART Integration',
    metaTitle: 'IndiaMART Lead Integration — Clienter Docs',
    metaDescription: 'Import IndiaMART buyer enquiries into your Clienter pipeline automatically by connecting your seller account. Available on the Pro and Ultra plans.',
    planBadge: 'Pro',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Integrations', href: '/docs/integrations' },
      { label: 'IndiaMART', href: '/docs/integrations/indiamart' }
    ],
    sections: [
      {
        id: 'overview',
        heading: 'What IndiaMART Integration Does',
        level: 2,
        content: 'Buyer enquiries from IndiaMART arrive on your Clienter board as leads, with the details IndiaMART shares: name, phone, email, city, the product, and the message. Available on Pro and Ultra.',
        planBadge: 'Pro'
      },
      {
        id: 'setup',
        heading: 'Connecting IndiaMART',
        level: 2,
        content: 'There are two ways to receive enquiries, and you can use both. The CRM key lets Clienter fetch them on a schedule. The Push URL lets IndiaMART send them the moment they come in.',
        steps: [
          'Go to Leads → Integrations.',
          'Pick IndiaMART under "Add a source".',
          'Paste your CRM key. You find it at seller.indiamart.com under Lead Manager → CRM API.',
          'Choose whether to bring in enquiries from the last 24 hours, 3 days, or 7 days.',
          'Create the connection.',
          'For instant delivery, copy the Push URL from the Setup tab and paste it in IndiaMART under Lead Manager → Import/Export Leads → Push API.'
        ],
        callout: { type: 'info', text: 'The CRM key is optional if you use the Push URL. It is stored encrypted. One IndiaMART account can be connected per workspace.' }
      },
      {
        id: 'sync-details',
        heading: 'How Lead Sync Works',
        level: 2,
        content: 'With the Push URL, enquiries arrive as they happen. With the CRM key, Clienter checks for new ones about every 15 minutes, and you can press "Sync now" when you do not want to wait. If the same phone number or email is already on your board, the new enquiry can be added to that lead as a note instead of creating a second one. You control this under Routing, along with the stage and the person new leads go to.'
      },
      {
        id: 'limitations',
        heading: 'Limitations',
        level: 3,
        content: 'The first import can go back up to 7 days. For anything older, export the enquiries from IndiaMART and import the file into Leads. Replies are not sent back to IndiaMART from Clienter.',
        callout: { type: 'warning', text: 'If you create a new CRM key in IndiaMART, paste it into the connection in Clienter. If IndiaMART rejects a key, the connection asks you to reconnect.' }
      }
    ],
    relatedLinks: [
      { title: 'Meta Lead Ads', href: '/docs/integrations/meta-ads' },
      { title: 'Webhook Integration', href: '/docs/integrations/webhook' },
      { title: 'Integrations Overview', href: '/docs/integrations' }
    ]
  },

  'integrations/webhook': {
    slug: 'integrations/webhook',
    title: 'Webhook Integration',
    metaTitle: 'Webhook Integration for Custom Lead Sources — Clienter Docs',
    metaDescription: 'Send leads from Zapier, Make, Pabbly, your own form or any tool that makes web requests into Clienter. Fields, responses, limits and signatures.',
    planBadge: 'Pro',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Integrations', href: '/docs/integrations' },
      { label: 'Webhooks', href: '/docs/integrations/webhook' }
    ],
    sections: [
      {
        id: 'overview',
        heading: 'What Webhooks Do',
        level: 2,
        content: 'A webhook is a private URL that accepts leads from other tools. Anything that can send a web request can use it: Zapier, Make, Pabbly, a form builder, or your own code. Each valid request creates a lead on your board. Available on Pro and Ultra.',
        planBadge: 'Pro'
      },
      {
        id: 'setup',
        heading: 'Getting Your Webhook URL',
        level: 2,
        content: 'An owner or admin of the workspace creates the URL.',
        steps: [
          'Go to Leads → Integrations.',
          'Pick Webhook under "Add a source".',
          'Give it a name you will recognise, such as "LinkedIn via Zapier", and create the connection.',
          'Copy the URL from the Setup tab and paste it into the other tool.',
          'Under Routing, choose the lead source, the stage, and the person new leads go to.',
          'Send a test lead, then check the Activity tab.'
        ],
        callout: { type: 'tip', text: 'Create one webhook for each source. Each has its own URL, lead source, stage, and owner, so you can see where leads come from.' }
      },
      {
        id: 'payload-format',
        heading: 'What to Send',
        level: 2,
        content: 'Send a POST request with JSON or normal form data. Clienter recognises common field names for name, email, phone, company, city, budget, and message. No single field is required, but at least one of these must be there. Anything else is kept on the lead as an extra field, and you can change the matching on the Fields tab. Example: { "name": "Priya Sharma", "email": "priya@example.com", "phone": "+919876543210", "message": "Need a new website" }. You can also send a list of up to 25 leads in one request. The body can be up to 64 KB, and files are ignored.',
        callout: { type: 'info', text: 'Add an external_id with your own unique id for the lead. If your tool sends the same lead twice, Clienter creates it only once.' }
      },
      {
        id: 'responses',
        heading: 'Responses',
        level: 2,
        content: 'A successful request returns HTTP 200 with { "ok": true, "received": 1 }. Error codes: 401 when the signature is wrong, 404 when the URL is not valid, 413 when the body is too large, 422 when no lead details were found, and 429 when you send too fast. The Activity tab shows what arrived and lets you retry a lead that failed.'
      },
      {
        id: 'security',
        heading: 'Webhook Security',
        level: 3,
        content: 'The URL contains a secret token, so treat it like a password. If it leaks, create a new URL from the Setup tab. The old one stops working right away, so update the tools that use it. For more protection, turn on "Require a signature". Each request must then carry the header X-Clienter-Signature with sha256= followed by the HMAC-SHA256 of the raw body, made with your signing secret.'
      }
    ],
    faqs: [
      { q: 'Can I receive data other than leads via webhook?', a: 'No. Webhooks create leads only. When a lead says yes, convert it to a client in Clienter.' },
      { q: 'Is there a rate limit?', a: 'Yes. Each URL accepts up to 120 requests a minute and 2,000 an hour. Above that the request gets HTTP 429, so wait and send it again.' },
      { q: 'What if the same person is sent twice?', a: 'If the email or phone number is already on your board, Clienter can add a note to that lead instead of creating a second one. You control this under Routing.' },
      { q: 'Does Clienter send webhooks out?', a: 'No. This webhook only receives leads.' }
    ],
    relatedLinks: [
      { title: 'Contact Form', href: '/docs/integrations/contact-form' },
      { title: 'Meta Lead Ads', href: '/docs/integrations/meta-ads' },
      { title: 'Integrations Overview', href: '/docs/integrations' }
    ]
  },

  'integrations/contact-form': {
    slug: 'integrations/contact-form',
    title: 'Website Contact Form',
    metaTitle: 'Website Contact Form to CRM: Clienter Lead Capture',
    metaDescription: 'Send every enquiry from your website form to Clienter with one line of code, or share a hosted form link. Setup, what is captured, and spam limits.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Integrations', href: '/docs/integrations' },
      { label: 'Contact Form', href: '/docs/integrations/contact-form' }
    ],
    sections: [
      {
        id: 'overview',
        heading: 'Two Ways to Capture Website Enquiries',
        level: 2,
        content: 'If your website already has a contact form, connect it with one line of code. Every enquiry is then copied to your leads in Clienter, and your form keeps working as it does now. This is a lead source on Pro and Ultra. If you do not have a form, create a hosted form in Clienter and share its link. That works on every plan.'
      },
      {
        id: 'setup',
        heading: 'Connecting the Form You Already Have',
        level: 2,
        content: 'You do not need a new form or a backend.',
        steps: [
          'Go to Leads → Integrations.',
          'Pick Website contact form under "Add a source" and create the connection.',
          'Copy the line of code from the Setup tab. If you use an AI website builder, copy the ready-made prompt instead.',
          'Paste the code just before the closing body tag of your site.',
          'Under Routing, choose the stage and the person new leads go to.',
          'Fill in the form on your site once and check that the lead appears.'
        ],
        callout: { type: 'tip', text: 'It works on any site where you can add a script tag, including WordPress, Webflow, and hand-coded sites.' }
      },
      {
        id: 'what-is-captured',
        heading: 'What Is Captured',
        level: 2,
        content: 'The code watches for forms on your page. When someone submits a form with an email or phone number filled in, a copy of the answers goes to Clienter. Passwords, card numbers, and files are never sent, and forms with a password field are skipped. The code does not change how your form looks.'
      },
      {
        id: 'customization',
        heading: 'Choosing Which Forms Are Captured',
        level: 3,
        content: 'To capture one form only, add data-form with its selector to the script tag, for example data-form="#contact". To leave a form out, add the attribute data-clienter-ignore to that form. If your site sends the form with its own JavaScript, call window.clienterCaptureLead with the name, email, phone, and message.'
      },
      {
        id: 'hosted-form',
        heading: 'Using a Hosted Form Link Instead',
        level: 2,
        content: 'On the Leads page, choose "Collect form". You get a link to a form hosted by Clienter that you can put behind a button, in your bio, or in a WhatsApp message. It asks for name, phone, email, and message. You can add company, location, budget, and your own questions, change the thank-you message, and choose the stage and owner for new leads. You can pause the form at any time.'
      },
      {
        id: 'spam-protection',
        heading: 'Spam Protection',
        level: 3,
        content: 'Both options limit how many times one visitor can submit in a short time. Hosted forms also ask for a CAPTCHA when a form becomes unusually busy. If the code for your website form is misused, generate a new one from the Setup tab. The old code stops working, so replace it on your site.'
      }
    ],
    relatedLinks: [
      { title: 'Webhook Integration', href: '/docs/integrations/webhook' },
      { title: 'Review Badge', href: '/docs/integrations/review-badge' },
      { title: 'Integrations Overview', href: '/docs/integrations' }
    ]
  },

  'integrations/review-badge': {
    slug: 'integrations/review-badge',
    title: 'Embeddable Review Badge',
    metaTitle: 'Review Badge for Your Website — Clienter Docs',
    metaDescription: 'Show your Clienter star rating and review count on your website. Copy one snippet, paste it in, and it stays up to date. Available on all plans.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Integrations', href: '/docs/integrations' },
      { label: 'Review Badge', href: '/docs/integrations/review-badge' }
    ],
    sections: [
      {
        id: 'overview',
        heading: 'What the Review Badge Is',
        level: 2,
        content: 'The review badge is a small block for your website that shows your average star rating and how many reviews you have on Clienter. It links to your public Clienter page, where visitors can read the reviews. It is available on every plan.'
      },
      {
        id: 'setup',
        heading: 'Adding the Badge to Your Website',
        level: 2,
        content: 'Copy the code once and paste it where the badge should appear.',
        steps: [
          'Go to Settings → Organization, or to the Visibility & share tab of your business page.',
          'Find the reviews badge card.',
          'Copy the code.',
          'Paste it into your website\'s HTML where you want the badge.'
        ],
        callout: { type: 'info', text: 'There is one badge design, with a white background. It has no style or colour settings.' }
      },
      {
        id: 'how-it-works',
        heading: 'How It Updates',
        level: 2,
        content: 'The badge loads your current rating each time someone opens your page. A new review can take an hour or so to show, because the numbers are cached for speed. You never need to change the code.',
        callout: { type: 'info', text: 'The badge only counts reviews left on Clienter. It does not include reviews from Google, Facebook, or other sites.' }
      },
      {
        id: 'collecting-reviews',
        heading: 'Getting Reviews from Clients',
        level: 3,
        content: 'Clients leave reviews from their client portal. Mark the project as Completed, open its Reviews card, and copy the link or send it by WhatsApp. A review is a rating from 1 to 5 stars with an optional comment.',
        callout: { type: 'tip', text: 'Ask soon after handover, while the work is fresh in the client\'s mind.' }
      }
    ],
    relatedLinks: [
      { title: 'Client Portal Features', href: '/docs/portal/features' },
      { title: 'Contact Form', href: '/docs/integrations/contact-form' },
      { title: 'Integrations Overview', href: '/docs/integrations' }
    ]
  },

  // ─── CLIENT PORTAL ─────────────────────────────────────────────────────────

  'portal': {
    slug: 'portal',
    title: 'Client portal overview',
    metaTitle: 'Client Portal Overview: What Clients See',
    metaDescription: 'Give your clients a professional portal to view projects, invoices, files, messages, and more — included with every Clienter plan.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Client Portal', href: '/docs/portal' }
    ],
    sections: [
      {
        id: 'what-is-portal',
        heading: 'What Is the Client Portal?',
        level: 2,
        content: 'The Client Portal is a dedicated, branded space where your clients can log in to view their projects, invoices, files, messages, tasks, and deliverables. It replaces endless email threads and "can you send me that file again" messages with a single link your client can bookmark. Every Clienter plan includes portal access. The number of clients you can invite depends on your plan.'
      },
      {
        id: 'why-use-portal',
        heading: 'Why Use the Portal',
        level: 2,
        content: 'The portal makes you look more professional and saves you time. Clients can check project status without messaging you. They can download invoices and files on their own. They can leave reviews, approve deliverables, and communicate through a threaded message interface — all in one place. It reduces back-and-forth and keeps your client relationships organized.'
      },
      {
        id: 'portal-plans',
        heading: 'Portal Access by Plan',
        level: 2,
        content: 'The portal is on every plan. Higher plans let you invite more clients, and the current numbers are on the pricing page. Pro and Ultra remove the "Powered by Clienter" line from the portal. Ultra adds white-label branding and your own domain (for example, portal.youragency.com instead of the default Clienter URL).',
        callout: { type: 'info', text: 'Portal access is per client, not per project. Once a client has portal access, they can see all projects, invoices, and files associated with their account.' }
      }
    ],
    relatedLinks: [
      { title: 'What Clients See', href: '/docs/portal/overview' },
      { title: 'Setting Up the Portal', href: '/docs/portal/setup' },
      { title: 'Portal Features', href: '/docs/portal/features' },
      { title: 'Client Login', href: '/docs/portal/login' },
      { title: 'Client Notifications', href: '/docs/portal/notifications' }
    ]
  },

  'portal/overview': {
    slug: 'portal/overview',
    title: 'What Your Clients See',
    metaTitle: 'Inside the Client Portal Dashboard | Clienter Docs',
    metaDescription: 'A walkthrough of what your clients see when they log into their Clienter portal — projects, invoices, files, messages, and deliverables.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Client Portal', href: '/docs/portal' },
      { label: 'Overview', href: '/docs/portal/overview' }
    ],
    sections: [
      {
        id: 'client-dashboard',
        heading: 'The Client Dashboard',
        level: 2,
        content: 'When a client logs in, they see a clean dashboard with an overview of their active projects, recent invoices, unread messages, and pending tasks. The dashboard is designed for clarity — no clutter, no admin features, just the information relevant to that client.'
      },
      {
        id: 'what-clients-can-see',
        heading: 'What Clients Can Access',
        level: 2,
        content: 'Clients can view: **Projects** — status, timeline, milestones, and progress. **Invoices** — amounts, due dates, payment status, and download links. **Files** — all files you have shared with them, organized by project. **Documents** — contracts, proposals, and other documents you have attached. **Messages** — a threaded conversation with you and your team. **Tasks** — tasks assigned to them or visible to them. **Deliverables** — completed work items they can review and approve. **Reviews** — a form to leave a review of your work. **Secrets** — securely shared credentials like passwords and API keys.'
      },
      {
        id: 'what-clients-cannot-see',
        heading: 'What Clients Cannot Access',
        level: 2,
        content: 'Clients never see your internal notes, profit margins, cost breakdowns, other clients, team discussions marked as internal, or any settings. The portal shows only what is explicitly shared with that client. You control visibility at the project and file level.',
        callout: { type: 'info', text: 'Internal notes and team-only messages are clearly marked in your view so you always know what the client can and cannot see.' }
      },
      {
        id: 'branding',
        heading: 'Branding & Customization',
        level: 3,
        content: 'The portal displays your business name. On Ultra, you can white-label it with your logo and brand color, and use a custom domain so the portal URL matches your brand. Colors and layout follow a clean, neutral design that works well with any brand identity.'
      }
    ],
    relatedLinks: [
      { title: 'Setting Up the Portal', href: '/docs/portal/setup' },
      { title: 'Portal Features', href: '/docs/portal/features' },
      { title: 'Client Login', href: '/docs/portal/login' }
    ]
  },

  'portal/setup': {
    slug: 'portal/setup',
    title: 'Setting Up the Portal',
    metaTitle: 'Set Up the Client Portal — Clienter Docs',
    metaDescription: 'Step-by-step guide to enabling the Clienter Client Portal for a client — invite them, configure access, and customize what they see.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Client Portal', href: '/docs/portal' },
      { label: 'Setup', href: '/docs/portal/setup' }
    ],
    sections: [
      {
        id: 'enable-portal',
        heading: 'Enabling Portal Access for a Client',
        level: 2,
        content: 'Portal access is enabled per client. When you turn it on, the client receives an invitation email with a magic link to log in.',
        steps: [
          'Open a client\'s profile in Clienter.',
          'Click "Portal Access" in the sidebar or client settings.',
          'Toggle "Enable Portal" on.',
          'Verify the client\'s email address — this is where the login link is sent.',
          'Click "Send Invitation". The client receives an email with a magic link.',
          'Once the client clicks the link and logs in, their portal is active.'
        ]
      },
      {
        id: 'configure-visibility',
        heading: 'Configuring What Clients See',
        level: 2,
        content: 'By default, all projects, invoices, and shared files for a client are visible in their portal. You can control visibility at a granular level — hide specific projects from the portal, mark invoices as draft (not visible until published), and choose which files appear in the portal files section.',
        callout: { type: 'tip', text: 'Use the "Portal Visible" toggle on individual projects to control which projects appear in the client\'s portal. This is useful when you have internal or exploratory projects for a client that are not ready to share.' }
      },
      {
        id: 'custom-domain',
        heading: 'Custom Domain Setup',
        level: 2,
        content: 'Ultra includes serving the client portal from your own domain, such as portal.youragency.com, at no extra cost. Our team sets it up with you.',
        steps: [
          'Open the custom domain card in your Brand settings.',
          'Message us from the card with the domain you want to use.',
          'Add the DNS record we send you at your DNS provider.',
          'We check the record and attach the domain.',
          'Once it is live, your portal links use your custom domain.'
        ],
        planBadge: 'Ultra',
        callout: { type: 'info', text: 'DNS changes can take up to 48 hours to spread.' }
      },
      {
        id: 'resend-invitation',
        heading: 'Resending the Invitation',
        level: 3,
        content: 'If a client did not receive the invitation or the magic link expired, you can resend it from the client\'s profile → Portal Access → "Resend Invitation". Magic links expire after 24 hours for security. Each resend generates a new link and invalidates the previous one.'
      }
    ],
    relatedLinks: [
      { title: 'What Clients See', href: '/docs/portal/overview' },
      { title: 'Client Login', href: '/docs/portal/login' },
      { title: 'Portal Features', href: '/docs/portal/features' }
    ]
  },

  'portal/features': {
    slug: 'portal/features',
    title: 'Portal Features',
    metaTitle: 'Client Portal Features — Clienter Docs',
    metaDescription: 'Detailed breakdown of every Client Portal feature — projects, invoices, files, documents, messages, tasks, reviews, secrets, and deliverables.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Client Portal', href: '/docs/portal' },
      { label: 'Features', href: '/docs/portal/features' }
    ],
    sections: [
      {
        id: 'projects',
        heading: 'Projects',
        level: 2,
        content: 'Clients see all portal-visible projects with their status (active, paused, completed), timeline, milestones, and overall progress percentage. They cannot edit project details but can view updates in real time as you mark milestones complete or update the status.'
      },
      {
        id: 'invoices',
        heading: 'Invoices',
        level: 2,
        content: 'Published invoices appear in the portal with amount, due date, and payment status. Clients can download invoices as PDF. Clients pay you directly, and Clienter records the payment. A client can also tell you they have paid and attach proof from the portal.'
      },
      {
        id: 'files-documents',
        heading: 'Files & Documents',
        level: 2,
        content: 'Files shared with a client are organized by project. Clients can view and download files but cannot upload unless you enable the upload permission. Documents — contracts, proposals, briefs — appear in a separate Documents section. Supported file types include images, PDFs, spreadsheets, presentations, and common design formats.'
      },
      {
        id: 'messages',
        heading: 'Messages',
        level: 2,
        content: 'The portal includes a threaded messaging interface. Clients can send messages, attach files, and reply to specific threads. Messages marked as "internal" in your Clienter dashboard are never shown in the portal. Message notifications are sent via email and push (if enabled).',
        callout: { type: 'tip', text: 'Use messages in the portal instead of email to keep all client communication searchable and attached to the right project.' }
      },
      {
        id: 'tasks',
        heading: 'Tasks',
        level: 3,
        content: 'You can assign tasks to clients — such as "send brand guidelines" or "approve homepage mockup". These tasks appear in the client\'s portal with due dates. Clients can mark tasks complete, which updates your Clienter dashboard in real time.'
      },
      {
        id: 'deliverables',
        heading: 'Deliverables',
        level: 3,
        content: 'Deliverables are completed work items you share for client review. Clients can view the deliverable, leave comments, and either approve or request revisions. Approved deliverables are marked as complete in your project timeline. This creates a clear approval trail for every piece of work.'
      },
      {
        id: 'reviews',
        heading: 'Reviews',
        level: 3,
        content: 'Clients can leave a review from their portal: a rating from 1 to 5 stars and an optional comment. One-off projects can be reviewed once they are completed, and retainers at any time. Reviews appear on your business page and in your review badge. To ask for one, open the project\'s Reviews card and send the client the link.'
      },
      {
        id: 'secrets',
        heading: 'Secrets',
        level: 3,
        content: 'The Secrets section is an encrypted vault for sharing sensitive information like passwords, API keys, server credentials, and license keys. Both you and the client can add secrets. Secrets are encrypted in the browser before they are sent, so Clienter stores only the encrypted version.',
        callout: { type: 'warning', text: 'We recommend rotating credentials after a project ends. Do not use the secrets vault for payment card numbers or banking credentials.' }
      }
    ],
    relatedLinks: [
      { title: 'What Clients See', href: '/docs/portal/overview' },
      { title: 'Setting Up the Portal', href: '/docs/portal/setup' },
      { title: 'Client Login', href: '/docs/portal/login' },
      { title: 'Client Notifications', href: '/docs/portal/notifications' }
    ]
  },

  'portal/login': {
    slug: 'portal/login',
    title: 'How Clients Log In',
    metaTitle: 'Client Portal Login — Magic Link & Password — Clienter Docs',
    metaDescription: 'How your clients access their Clienter portal — magic link login for the first visit, optional password setup for returning visits.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Client Portal', href: '/docs/portal' },
      { label: 'Login', href: '/docs/portal/login' }
    ],
    sections: [
      {
        id: 'magic-link',
        heading: 'Magic Link Login',
        level: 2,
        content: 'The first time a client accesses their portal, they use a magic link sent to their email. They click the link and are logged in instantly — no password to remember. Magic links expire after 24 hours and can only be used once. If the link expires, the client can request a new one from the portal login page.',
        callout: { type: 'info', text: 'Magic links are the default login method. Clients do not need to create an account or remember a password to access their portal.' }
      },
      {
        id: 'password-setup',
        heading: 'Setting a Password',
        level: 2,
        content: 'After logging in via magic link, clients can optionally set a password for faster access on future visits. This is done from the portal\'s Account Settings page.',
        steps: [
          'Client logs in using the magic link.',
          'Client navigates to Account Settings (profile icon → Settings).',
          'Client clicks "Set Password".',
          'Client enters and confirms a password.',
          'On future visits, the client can log in with their email and password, or still use a magic link.'
        ]
      },
      {
        id: 'session-security',
        heading: 'Session & Security',
        level: 2,
        content: 'Portal sessions last 30 days by default. After 30 days of inactivity, the client is logged out and needs to use a magic link or password to log in again. Sessions are device-specific — logging in on a new browser or device requires a fresh login. There is no "remember me" option for security reasons.',
        callout: { type: 'tip', text: 'If a client reports being unable to log in, check their email address in Clienter — the magic link is sent to the email on file. Typos in the email field are the most common cause of login issues.' }
      },
      {
        id: 'revoking-access',
        heading: 'Revoking Portal Access',
        level: 3,
        content: 'You can revoke a client\'s portal access at any time from their profile → Portal Access → toggle off "Enable Portal". This immediately invalidates all active sessions and magic links. The client sees a "Portal access has been disabled" message if they try to log in. Re-enabling portal access requires sending a new invitation.'
      }
    ],
    relatedLinks: [
      { title: 'Setting Up the Portal', href: '/docs/portal/setup' },
      { title: 'Client Notifications', href: '/docs/portal/notifications' },
      { title: 'Portal Features', href: '/docs/portal/features' }
    ]
  },

  'portal/notifications': {
    slug: 'portal/notifications',
    title: 'Client Notifications & Push',
    metaTitle: 'Client Portal Notifications — Clienter Docs',
    metaDescription: 'How Clienter notifies your clients about project updates, new messages, invoices, and deliverables — email and push notifications.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Client Portal', href: '/docs/portal' },
      { label: 'Notifications', href: '/docs/portal/notifications' }
    ],
    sections: [
      {
        id: 'notification-types',
        heading: 'What Triggers a Notification',
        level: 2,
        content: 'Clients receive notifications for: new messages from you or your team, new invoices published to the portal, project status changes (e.g., moved to "completed"), new files or documents shared, deliverables ready for review, and task assignments and due date reminders. Each notification type can be enabled or disabled by the client from their portal settings.'
      },
      {
        id: 'email-notifications',
        heading: 'Email Notifications',
        level: 2,
        content: 'Email is the primary notification channel. When an event occurs, the client receives an email with a summary and a direct link to the relevant item in the portal. Emails are sent from notifications@clienter.co.in. Clients can unsubscribe from non-essential emails (like status updates) while keeping critical ones (like invoice notifications) active.',
        callout: { type: 'info', text: 'Emails include your business name in the subject line so clients recognize them. Example: "New message from Acme Design Studio — Clienter".' }
      },
      {
        id: 'push-notifications',
        heading: 'Push Notifications',
        level: 2,
        content: 'If a client accesses the portal from a mobile browser or installs it as a PWA (Progressive Web App), they can opt in to push notifications. Push notifications deliver real-time alerts for messages and deliverable approvals. Clients can enable push from their portal Account Settings → Notifications.',
        callout: { type: 'tip', text: 'Encourage clients to add the portal to their home screen on mobile — this enables push notifications and gives them app-like access without downloading anything.' }
      },
      {
        id: 'notification-controls',
        heading: 'Your Controls Over Client Notifications',
        level: 3,
        content: 'As the account owner, you can configure default notification preferences for all portal clients from Settings → Portal → Notifications. You can also disable specific notification types globally — for example, turning off task reminder emails for all clients. Individual clients can still override these defaults from their own portal settings.'
      },
      {
        id: 'quiet-hours',
        heading: 'Quiet Hours',
        level: 3,
        content: 'Clienter respects quiet hours for email notifications. Notifications triggered between 10 PM and 7 AM in the client\'s local timezone are queued and delivered at 7 AM. Push notifications are not affected by quiet hours — they are delivered immediately. You can adjust the quiet hours window from Settings → Portal → Notifications.',
        callout: { type: 'info', text: 'Quiet hours are based on the client\'s timezone, which is auto-detected from their browser. Clients can manually set their timezone in portal Account Settings.' }
      }
    ],
    relatedLinks: [
      { title: 'Portal Features', href: '/docs/portal/features' },
      { title: 'Client Login', href: '/docs/portal/login' },
      { title: 'Setting Up the Portal', href: '/docs/portal/setup' },
      { title: 'Client Portal Overview', href: '/docs/portal' }
    ]
  }
}
