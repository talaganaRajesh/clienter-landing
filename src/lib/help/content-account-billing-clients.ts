import type { HelpArticle } from '../docs/types'

const SUPPORT_LINE = 'Still need help? Contact us at support@clienter.co.in or use the Help button in the app.'

export const HELP_ACCOUNT_BILLING_CLIENTS: Record<string, HelpArticle> = {
  // ─── ACCOUNT ────────────────────────────────────────────────────────
  'account/signup': {
    slug: 'account/signup',
    title: 'How do I create an account?',
    metaTitle: 'Create a Clienter Account | Help Center',
    metaDescription: 'Sign up for Clienter in under a minute using email or Google. Start managing clients, projects, and invoices for free.',
    category: 'Account & Profile',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Account & Profile', href: '/help#account' },
      { label: 'How do I create an account?', href: '/help/account/signup' },
    ],
    answer: 'You can create a Clienter account for free using your email address or your Google account. The entire process takes less than a minute.',
    steps: [
      'Go to app.clienter.co.in/signup or click "Get Started" on the Clienter homepage.',
      'Choose "Continue with Google" for one-click signup, or enter your name, email address, and a strong password.',
      'If you signed up with email, check your inbox for a verification link and click it to confirm your address.',
      'Complete the onboarding wizard — choose your role (freelancer, agency, or team), name your organization, and optionally invite teammates.',
      'You\'re in! Your Free plan is active immediately, with no credit card needed.',
    ],
    sections: [
      {
        id: 'google-signup',
        heading: 'Signing up with Google',
        level: 3,
        content: 'When you choose Google signup, Clienter only requests your name and email — we never access your contacts, calendar, or drive. You can add a password later from Settings > Security if you want both login methods.',
      },
      {
        id: 'verification-email',
        heading: 'Didn\'t receive the verification email?',
        level: 3,
        content: 'Check your spam or promotions folder first. If the email still hasn\'t arrived after 5 minutes, click "Resend verification email" on the login page. Make sure you entered the correct email address during signup.',
        callout: { type: 'tip', text: 'Add noreply@clienter.co.in to your contacts so future emails from Clienter land in your primary inbox.' },
      },
    ],
    relatedLinks: [
      { title: 'How do I log in?', href: '/help/account/login' },
      { title: 'What\'s included in each plan?', href: '/help/billing/plans' },
    ],
    relatedDocs: [
      { title: 'Getting Started Guide', href: '/docs/getting-started' },
    ],
  },

  'account/login': {
    slug: 'account/login',
    title: 'How do I log in?',
    metaTitle: 'Log In to Clienter | Help Center',
    metaDescription: 'Log in to your Clienter account with email and password or Google. Troubleshoot common login issues.',
    category: 'Account & Profile',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Account & Profile', href: '/help#account' },
      { label: 'How do I log in?', href: '/help/account/login' },
    ],
    answer: 'Visit app.clienter.co.in/login and sign in with your email and password, or use "Continue with Google" if you signed up that way.',
    steps: [
      'Go to app.clienter.co.in/login.',
      'Enter the email address you used during signup.',
      'Type your password and click "Log In", or click "Continue with Google" to authenticate with your Google account.',
      'If you belong to multiple organizations, select the one you want to open.',
    ],
    sections: [
      {
        id: 'login-issues',
        heading: 'Common login issues',
        level: 3,
        content: 'If you see "Invalid credentials", double-check that you\'re using the same method you signed up with — email accounts and Google accounts are separate. If you forgot your password, use the "Forgot password?" link on the login page.',
      },
      {
        id: 'account-locked',
        heading: 'Account temporarily locked',
        level: 3,
        content: 'After 5 failed login attempts, your account is locked for 15 minutes as a security measure. Wait and try again, or reset your password immediately.',
        callout: { type: 'warning', text: 'If you suspect someone else is trying to access your account, reset your password right away and enable two-factor authentication from Settings > Security.' },
      },
    ],
    relatedLinks: [
      { title: 'How do I reset my password?', href: '/help/account/password-reset' },
      { title: 'How do I create an account?', href: '/help/account/signup' },
    ],
    relatedDocs: [
      { title: 'Getting Started Guide', href: '/docs/getting-started' },
    ],
  },

  'account/password-reset': {
    slug: 'account/password-reset',
    title: 'How do I reset my password?',
    metaTitle: 'Reset Your Clienter Password | Help Center',
    metaDescription: 'Forgot your Clienter password? Reset it in a few steps using your registered email address.',
    category: 'Account & Profile',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Account & Profile', href: '/help#account' },
      { label: 'How do I reset my password?', href: '/help/account/password-reset' },
    ],
    answer: 'You can reset your password from the login page at any time. A password-reset link will be sent to your registered email address.',
    steps: [
      'Go to app.clienter.co.in/login and click "Forgot password?".',
      'Enter the email address associated with your Clienter account.',
      'Check your inbox for an email from Clienter with the subject "Reset your password".',
      'Click the reset link in the email — it expires after 1 hour.',
      'Enter and confirm your new password. It must be at least 8 characters with a mix of letters and numbers.',
      'Click "Reset Password". You\'ll be logged in automatically.',
    ],
    sections: [
      {
        id: 'no-reset-email',
        heading: 'Didn\'t receive the reset email?',
        level: 3,
        content: 'Check your spam folder and make sure you entered the correct email address. If you originally signed up with Google, there is no password to reset — use "Continue with Google" on the login page instead. You can add a password from Settings > Security after logging in with Google.',
        callout: { type: 'info', text: 'Password reset links are single-use. If you click the link a second time, you\'ll need to request a new one.' },
      },
    ],
    relatedLinks: [
      { title: 'How do I log in?', href: '/help/account/login' },
    ],
    relatedDocs: [
      { title: 'Creating your account', href: '/docs/getting-started/signup' },
    ],
  },

  'account/delete': {
    slug: 'account/delete',
    title: 'How do I delete my account?',
    metaTitle: 'Delete Your Clienter Account | Help Center',
    metaDescription: 'Learn how to permanently delete your Clienter account. There is a 30-day recovery window before data is erased.',
    category: 'Account & Profile',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Account & Profile', href: '/help#account' },
      { label: 'How do I delete my account?', href: '/help/account/delete' },
    ],
    answer: 'You can delete your account from Settings. Your account closes straight away, but nothing is erased for 30 days and you can restore it at any point in that time. After 30 days, all data is permanently erased.',
    steps: [
      'If you are on a paid plan, cancel your subscription first.',
      'Go to **Settings** and find **Delete Account**.',
      'Enter your password and type "delete my account" to confirm.',
      'Your account closes for you and your team, and we email you a restore link.',
      'To restore it within 30 days, use that link, or sign in and choose **Restore my account**.',
    ],
    sections: [
      {
        id: 'what-gets-deleted',
        heading: 'What gets deleted?',
        level: 3,
        content: 'After the 30-day grace period we delete your clients, projects, invoices, proposals, contracts, files, and team data. This is finished within 90 days, except records we must keep by law, such as billing and tax records. If you are the only owner of an organization, that organization is deleted too.',
        callout: { type: 'warning', text: 'Save anything you need before deleting. You can also request a machine-readable copy of your data from Settings, under Account.' },
      },
      {
        id: 'active-subscription',
        heading: 'Deleting with an active subscription',
        level: 3,
        content: 'Deleting your account does not cancel your subscription. If you are on Pro or Ultra, cancel it first from the billing page, otherwise an active UPI or card mandate can keep charging you.',
      },
    ],
    relatedLinks: [
      { title: 'How do I cancel my subscription?', href: '/help/billing/cancel' },
    ],
    relatedDocs: [
      { title: 'Deleting your account', href: '/docs/billing/delete-account' },
    ],
  },

  'account/switch-org': {
    slug: 'account/switch-org',
    title: 'Can I switch between organizations?',
    metaTitle: 'Switch Between Organizations in Clienter | Help Center',
    metaDescription: 'Manage multiple businesses or teams by switching between organizations in Clienter without logging out.',
    category: 'Account & Profile',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Account & Profile', href: '/help#account' },
      { label: 'Can I switch between organizations?', href: '/help/account/switch-org' },
    ],
    answer: 'Yes. If you belong to more than one organization — for example, your own freelance practice and a client\'s agency — you can switch between them instantly without logging out.',
    steps: [
      'Click your organization name or avatar in the bottom-left corner of the sidebar.',
      'A dropdown will show all organizations linked to your account.',
      'Click the organization you want to switch to. The app will reload with that organization\'s data.',
    ],
    sections: [
      {
        id: 'create-new-org',
        heading: 'Creating a new organization',
        level: 3,
        content: 'In the same organization switcher dropdown, click "Create Organization" to set up a new workspace. Each organization has its own plan, billing, clients, and team members. Your personal login stays the same across all of them.',
        callout: { type: 'info', text: 'Each organization has its own separate subscription. A Pro plan on one organization does not carry over to another.' },
      },
    ],
    relatedLinks: [
      { title: 'How do I create an account?', href: '/help/account/signup' },
    ],
    relatedDocs: [
      { title: 'Team & Organization Settings', href: '/docs/settings' },
    ],
  },

  // ─── BILLING ────────────────────────────────────────────────────────
  'billing/plans': {
    slug: 'billing/plans',
    title: 'What\'s included in each plan?',
    metaTitle: 'Clienter Pricing Plans Compared | Help Center',
    metaDescription: 'Compare the Clienter Free, Pro, and Ultra plans: what every plan includes, and which features Pro and Ultra add.',
    category: 'Billing & Subscription',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Billing & Subscription', href: '/help#billing' },
      { label: 'What\'s included in each plan?', href: '/help/billing/plans' },
    ],
    answer: 'Clienter offers three plans: Free, Pro, and Ultra. Every plan includes the core platform — client management, projects, invoicing, proposals, and a client portal. Paid plans unlock higher limits and premium features.',
    sections: [
      {
        id: 'free-plan',
        heading: 'Free — ₹0/month',
        level: 2,
        content: 'The Free plan is for solo freelancers just getting started. You get clients, projects, leads, invoicing, proposals, contracts, expense tracking, Google Calendar, a client portal, and the AI Quote Builder, all within the Free limits. No credit card required.',
      },
      {
        id: 'pro-plan',
        heading: 'Pro — ₹399/month or $19/month',
        level: 2,
        content: 'Pro is built for growing freelancers and small agencies. It raises every limit and adds lead integrations (Meta Lead Ads, IndiaMART, webhooks), invoice payment reminders, retainer auto-invoicing, MCP access for AI assistants, a client portal without the "Powered by Clienter" line, and email support.',
      },
      {
        id: 'ultra-plan',
        heading: 'Ultra — ₹799/month or $39/month',
        level: 2,
        content: 'Ultra is the full plan for established agencies and teams. It includes everything in Pro with the highest limits, plus payroll management, white-label branding, your own domain for the client portal, and priority support.',
      },
      {
        id: 'comparison',
        heading: 'Plan limits',
        level: 2,
        content: 'Limits on clients, projects, teammates, active leads, client portals, storage, and AI generations grow from Free to Pro to Ultra. The pricing page has the full comparison with the current numbers.',
      },
    ],
    relatedLinks: [
      { title: 'How do I upgrade to Pro or Ultra?', href: '/help/billing/upgrade' },
      { title: 'What happens if I downgrade?', href: '/help/billing/downgrade' },
    ],
    relatedDocs: [
      { title: 'Pricing Page', href: '/pricing' },
    ],
  },

  'billing/upgrade': {
    slug: 'billing/upgrade',
    title: 'How do I upgrade to Pro or Ultra?',
    metaTitle: 'Upgrade Your Clienter Plan | Help Center',
    metaDescription: 'Upgrade to Clienter Pro or Ultra in a few clicks. Your new features activate instantly after payment.',
    category: 'Billing & Subscription',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Billing & Subscription', href: '/help#billing' },
      { label: 'How do I upgrade to Pro or Ultra?', href: '/help/billing/upgrade' },
    ],
    answer: 'You can upgrade at any time from Settings > Billing. The new plan starts immediately and is billed monthly at its full price.',
    steps: [
      'Go to Settings > Billing.',
      'Click "Upgrade Plan" next to the plan you want (Pro or Ultra).',
      'Pay with UPI, card, or netbanking through Razorpay in India, or with PayPal elsewhere.',
      'Your new limits and features activate as soon as the payment is confirmed.',
    ],
    sections: [
      {
        id: 'proration',
        heading: 'How upgrades are billed',
        level: 3,
        content: 'Upgrading from Pro to Ultra starts a new monthly subscription at the full Ultra price, and your Pro subscription is then cancelled. Unused days on Pro are not credited.',
      },
      {
        id: 'international-billing',
        heading: 'International billing',
        level: 3,
        content: 'Customers in India pay in INR through Razorpay. Customers elsewhere pay in USD through PayPal. Your billing region is set at your first checkout. Contact support@clienter.co.in if you need to change it.',
      },
    ],
    relatedLinks: [
      { title: 'What\'s included in each plan?', href: '/help/billing/plans' },
      { title: 'Where can I find my invoices?', href: '/help/billing/invoice' },
    ],
    relatedDocs: [
      { title: 'Pricing Page', href: '/pricing' },
    ],
  },

  'billing/downgrade': {
    slug: 'billing/downgrade',
    title: 'What happens if I downgrade?',
    metaTitle: 'Downgrading Your Clienter Plan | Help Center',
    metaDescription: 'What happens when your paid Clienter plan ends: when you move to Free, the 7-day grace period, and which records become read-only.',
    category: 'Billing & Subscription',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Billing & Subscription', href: '/help#billing' },
      { label: 'What happens if I downgrade?', href: '/help/billing/downgrade' },
    ],
    answer: 'To move down, cancel your subscription. You keep your current plan until the end of the period you have paid for, then your account moves to Free. You get 7 more days of full editing, and after that records above the Free limits become read-only. Nothing is deleted.',
    steps: [
      'Go to Settings > Billing.',
      'Choose to cancel your subscription.',
      'Confirm. You keep your current features until the billing period ends.',
    ],
    sections: [
      {
        id: 'grace-period',
        heading: 'Grace period',
        level: 2,
        content: 'Your current plan stays active until the end of the billing cycle you\'ve already paid for. After your account moves to Free, all your records stay fully editable for another 7 days. There is no direct switch from Ultra to Pro, but you can subscribe to Pro once your Ultra plan has ended.',
      },
      {
        id: 'read-only',
        heading: 'What happens to excess data?',
        level: 2,
        content: 'After the 7 days, clients, projects, leads, and team members above the Free limits become read-only. Your oldest records stay editable, up to the limit. You can still view, export, and delete the read-only ones. To edit everything again, upgrade, or delete records you no longer need until you\'re within the Free limits.',
        callout: { type: 'warning', text: 'No data is ever deleted when a plan ends. Your records are kept for as long as your account exists.' },
      },
      {
        id: 'features-lost',
        heading: 'Features you\'ll lose',
        level: 3,
        content: 'Features that Free does not include, such as lead integrations, invoice reminders, auto-invoicing, payroll, and white-label branding, stop once the plan ends. White-label portals go back to showing Clienter branding.',
      },
    ],
    relatedLinks: [
      { title: 'What\'s included in each plan?', href: '/help/billing/plans' },
      { title: 'How do I cancel my subscription?', href: '/help/billing/cancel' },
    ],
    relatedDocs: [
      { title: 'Pricing Page', href: '/pricing' },
    ],
  },

  'billing/payment-failed': {
    slug: 'billing/payment-failed',
    title: 'My payment failed, what do I do?',
    metaTitle: 'Fix a Failed Payment on Clienter | Help Center',
    metaDescription: 'What to do when a Clienter subscription payment fails: common causes, how retries work, and what happens to your plan and your data.',
    category: 'Billing & Subscription',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Billing & Subscription', href: '/help#billing' },
      { label: 'My payment failed, what do I do?', href: '/help/billing/payment-failed' },
    ],
    answer: 'Failed payments are usually caused by an expired card, insufficient funds, or a bank block. The payment provider retries the charge automatically, and we email you when a renewal fails.',
    steps: [
      'Check that your card or UPI mandate is active and has enough balance.',
      'Ask your bank whether it blocked the recurring charge, and authorize it if so.',
      'Go to Settings > Billing to check your plan and payment status.',
      'If the charge keeps failing, contact support@clienter.co.in. Once a payment succeeds, your plan continues.',
    ],
    sections: [
      {
        id: 'retry-schedule',
        heading: 'Automatic retries',
        level: 3,
        content: 'The payment provider retries failed renewals on its own schedule. If the charge never goes through, your account moves to the Free plan after your paid period ends. Your data is kept, exactly as if you had cancelled.',
      },
      {
        id: 'bank-blocks',
        heading: 'International or bank-side blocks',
        level: 3,
        content: 'Some banks flag recurring international charges. If you see a "declined by issuer" error, call your bank and authorize the charge from Clienter (processed via our payment partner).',
        callout: { type: 'tip', text: 'Each workspace stays with the provider it first subscribed through. Contact support@clienter.co.in if you need to switch between Razorpay and PayPal.' },
      },
    ],
    relatedLinks: [
      { title: 'How do I upgrade to Pro or Ultra?', href: '/help/billing/upgrade' },
      { title: 'Where can I find my invoices?', href: '/help/billing/invoice' },
    ],
    relatedDocs: [
      { title: 'Billing & Payments Docs', href: '/docs/billing' },
    ],
  },

  'billing/cancel': {
    slug: 'billing/cancel',
    title: 'How do I cancel my subscription?',
    metaTitle: 'Cancel Your Clienter Subscription | Help Center',
    metaDescription: 'Cancel your Clienter Pro or Ultra subscription anytime. Keep access until the end of your billing cycle.',
    category: 'Billing & Subscription',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Billing & Subscription', href: '/help#billing' },
      { label: 'How do I cancel my subscription?', href: '/help/billing/cancel' },
    ],
    answer: 'You can cancel your subscription at any time from Settings > Billing. After cancellation, you keep access to all paid features until the end of your current billing cycle, then your account moves to the Free plan.',
    steps: [
      'Go to Settings > Billing.',
      'Click "Cancel Subscription".',
      'Select a reason for cancelling (optional but helpful for us).',
      'Confirm by clicking "Yes, Cancel".',
      'Your subscription status changes to "Cancelling" — you keep paid features until the period ends.',
    ],
    sections: [
      {
        id: 'after-cancellation',
        heading: 'What happens after cancellation?',
        level: 3,
        content: 'Once the billing cycle ends, your account reverts to the Free plan. You keep full editing for 7 days, then records above the Free limits become read-only. No data is deleted. You can resubscribe at any time to edit everything again.',
        callout: { type: 'info', text: 'Cancelling stops future charges. It does not delete your account or your data.' },
      },
    ],
    relatedLinks: [
      { title: 'What happens if I downgrade?', href: '/help/billing/downgrade' },
      { title: 'How do I delete my account?', href: '/help/account/delete' },
      { title: 'What\'s your refund policy?', href: '/help/billing/refund' },
    ],
    relatedDocs: [
      { title: 'Billing & Payments Docs', href: '/docs/billing' },
    ],
  },

  'billing/invoice': {
    slug: 'billing/invoice',
    title: 'Where can I find my subscription invoices?',
    metaTitle: 'Download Clienter Subscription Invoices | Help Center',
    metaDescription: 'See your Clienter subscription payments in your billing settings and download the payment history as a PDF.',
    category: 'Billing & Subscription',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Billing & Subscription', href: '/help#billing' },
      { label: 'Where can I find my subscription invoices?', href: '/help/billing/invoice' },
    ],
    answer: 'Your subscription payments are listed under Payment history in Settings > Billing, and you can download the history as a PDF.',
    steps: [
      'Go to Settings > Billing.',
      'Scroll down to Payment history.',
      'Each row shows the date, amount, plan, and payment status.',
      'Open the menu next to Payment history and choose Download PDF.',
    ],
    sections: [
      {
        id: 'missing-invoice',
        heading: 'Missing a payment?',
        level: 3,
        content: 'Payments appear in the history after they succeed. If you can\'t find one, contact support@clienter.co.in with the approximate date and amount.',
      },
    ],
    relatedLinks: [
      { title: 'My payment failed, what do I do?', href: '/help/billing/payment-failed' },
    ],
    relatedDocs: [
      { title: 'Billing & Payments Docs', href: '/docs/billing' },
    ],
  },

  'billing/refund': {
    slug: 'billing/refund',
    title: 'What\'s your refund policy?',
    metaTitle: 'Clienter Refund Policy | Help Center',
    metaDescription: 'Clienter subscription payments are non-refundable, but you can cancel anytime. See when we do refund a charge and how to report a billing mistake.',
    category: 'Billing & Subscription',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Billing & Subscription', href: '/help#billing' },
      { label: 'What\'s your refund policy?', href: '/help/billing/refund' },
    ],
    answer: 'Payments already made are non-refundable. Plans are billed one month at a time, so you can cancel anytime to stop future charges and keep your plan until the end of the paid period. We do put genuine billing mistakes right.',
    sections: [
      {
        id: 'monthly-refunds',
        heading: 'Monthly subscriptions',
        level: 2,
        content: 'When you cancel, you keep access until the end of the billing period, but no partial refund is issued for unused days. You can try Clienter on the Free plan before you pay for anything.',
      },
      {
        id: 'duplicate-charges',
        heading: 'Duplicate or accidental charges',
        level: 3,
        content: 'If you were charged twice, charged incorrectly, or could not use your plan for an extended period because of a fault on our side, email support@clienter.co.in within 7 days of the charge with the transaction details. We\'ll investigate and issue a refund where appropriate.',
      },
    ],
    relatedLinks: [
      { title: 'How do I cancel my subscription?', href: '/help/billing/cancel' },
      { title: 'Where can I find my invoices?', href: '/help/billing/invoice' },
    ],
    relatedDocs: [
      { title: 'Refund & Cancellation Policy', href: '/refund' },
      { title: 'Terms of Service', href: '/terms' },
    ],
  },

  // ─── CLIENTS ────────────────────────────────────────────────────────
  'clients/add': {
    slug: 'clients/add',
    title: 'How do I add a client?',
    metaTitle: 'Add a Client in Clienter | Help Center',
    metaDescription: 'Add a new client to Clienter with their details, company info, and billing preferences in a few clicks.',
    category: 'Client Management',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Client Management', href: '/help#clients' },
      { label: 'How do I add a client?', href: '/help/clients/add' },
    ],
    answer: 'You can add a client from the Clients section of the dashboard. Fill in their basic info and you\'re ready to create projects, send invoices, and share a portal with them.',
    steps: [
      'Go to the Clients page from the sidebar.',
      'Click the "+ Add Client" button in the top-right corner.',
      'Enter the client\'s name, email address, and optionally their company name, phone number, and billing address.',
      'Choose a label or tag to categorize the client (e.g., "Active", "Lead", or a custom tag).',
      'Click "Save Client". The client is now in your directory and ready for projects and invoices.',
    ],
    sections: [
      {
        id: 'required-fields',
        heading: 'Required vs. optional fields',
        level: 3,
        content: 'Only the client\'s name is strictly required. However, adding an email address is strongly recommended — it\'s needed for sending invoices, proposals, and portal invitations. You can always edit and add more details later.',
      },
      {
        id: 'bulk-import',
        heading: 'Importing clients in bulk',
        level: 3,
        content: 'If you\'re migrating from another tool, you can import clients via CSV. Go to Clients > Import and upload a CSV file with columns for name, email, company, and phone. Clienter will map the columns and let you review before importing.',
        callout: { type: 'tip', text: 'Download the sample CSV template from the import page to make sure your columns match Clienter\'s expected format.' },
      },
    ],
    relatedLinks: [
      { title: 'How do I edit client details?', href: '/help/clients/edit' },
      { title: 'How do I invite a client to the portal?', href: '/help/clients/portal-invite' },
      { title: 'I\'ve hit my client limit, what do I do?', href: '/help/clients/limits' },
    ],
    relatedDocs: [
      { title: 'Client Management Docs', href: '/docs/clients' },
    ],
  },

  'clients/edit': {
    slug: 'clients/edit',
    title: 'How do I edit client details?',
    metaTitle: 'Edit Client Details in Clienter | Help Center',
    metaDescription: 'Update a client\'s name, email, company, billing address, or tags in Clienter at any time.',
    category: 'Client Management',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Client Management', href: '/help#clients' },
      { label: 'How do I edit client details?', href: '/help/clients/edit' },
    ],
    answer: 'You can edit any client\'s details at any time from their profile page. Changes take effect immediately and are reflected on all future invoices and proposals.',
    steps: [
      'Go to the Clients page from the sidebar.',
      'Click on the client you want to edit.',
      'On the client profile page, click "Edit" or click directly on any field to modify it inline.',
      'Update the information — name, email, company, phone, billing address, tags, or notes.',
      'Click "Save" to apply the changes.',
    ],
    sections: [
      {
        id: 'existing-invoices',
        heading: 'Effect on existing invoices',
        level: 3,
        content: 'Editing a client\'s details does not retroactively change invoices or proposals that have already been sent or finalized. Only new documents will use the updated information. If you need to correct a sent invoice, void it and create a new one.',
      },
    ],
    relatedLinks: [
      { title: 'How do I add a client?', href: '/help/clients/add' },
      { title: 'Can I delete a client?', href: '/help/clients/delete' },
    ],
    relatedDocs: [
      { title: 'Client Management Docs', href: '/docs/clients' },
    ],
  },

  'clients/delete': {
    slug: 'clients/delete',
    title: 'Can I delete a client?',
    metaTitle: 'Delete a Client in Clienter | Help Center',
    metaDescription: 'What happens when you delete a client in Clienter: which projects, invoices, and files are permanently deleted, and what stays in your account.',
    category: 'Client Management',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Client Management', href: '/help#clients' },
      { label: 'Can I delete a client?', href: '/help/clients/delete' },
    ],
    answer: 'Yes, but proceed with caution. Deleting a client permanently deletes their projects, the invoices and payments on those projects, retainers, meetings, files, and portal access. This cannot be undone.',
    steps: [
      'Go to the Clients page and select the client.',
      'Click the three-dot menu on the client profile page and choose "Delete Client".',
      'Read the warning carefully. It lists what will be permanently deleted.',
      'Type "delete" to confirm.',
    ],
    sections: [
      {
        id: 'what-is-deleted',
        heading: 'What gets permanently deleted?',
        level: 2,
        content: 'Deleting a client removes their profile, their projects with the invoices and payments on them, retainers, meetings, client files, reviews, and portal access. Your past revenue figures change as a result. Proposals, contracts, and invoices that were not attached to a project stay in your account without the client link, and tasks stay without the client tag.',
        callout: { type: 'warning', text: 'Deleting a client permanently removes project revenue history. If you just want to stop working with them, leave the client in your list, or export what you need before deleting.' },
      },
    ],
    relatedLinks: [
      { title: 'How do I edit client details?', href: '/help/clients/edit' },
      { title: 'I\'ve hit my client limit, what do I do?', href: '/help/clients/limits' },
    ],
    relatedDocs: [
      { title: 'Client Management Docs', href: '/docs/clients' },
    ],
  },

  'clients/portal-invite': {
    slug: 'clients/portal-invite',
    title: 'How do I invite a client to the portal?',
    metaTitle: 'Invite a Client to Their Portal in Clienter | Help Center',
    metaDescription: 'Send a portal invitation to your client so they can view projects, invoices, and files in their own dashboard.',
    category: 'Client Management',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Client Management', href: '/help#clients' },
      { label: 'How do I invite a client to the portal?', href: '/help/clients/portal-invite' },
    ],
    answer: 'The client portal gives your clients a branded dashboard where they can view projects, approve proposals, see invoices, and share files. You can invite them with a single click.',
    steps: [
      'Go to the Clients page and select the client.',
      'Click the "Portal" tab on their profile page.',
      'Click "Invite to Portal".',
      'Verify the client\'s email address (this is where the invitation will be sent).',
      'Click "Send Invitation". The client will receive an email with a link to set up their portal access.',
    ],
    sections: [
      {
        id: 'portal-access',
        heading: 'What can clients see in the portal?',
        level: 3,
        content: 'Clients can view their active projects and progress, pending and paid invoices, proposals awaiting approval, shared files and documents, and any messages you send through the portal. They cannot see your internal notes, cost breakdowns, profit margins, or other clients\' data.',
      },
      {
        id: 'portal-customization',
        heading: 'Customizing the portal',
        level: 3,
        content: 'The portal shows your business name. Pro and Ultra remove the "Powered by Clienter" line. On Ultra, you can white-label the portal with your logo and brand color and use your own domain.',
        callout: { type: 'info', text: 'Each client gets their own portal link. The number of clients you can invite depends on your plan. See the pricing page for the current limits on each plan.' },
      },
      {
        id: 'resend-invite',
        heading: 'Client didn\'t receive the invite?',
        level: 3,
        content: 'Check that the email address on file is correct. You can resend the invitation from the Portal tab at any time. Ask your client to check their spam folder for an email from portal@clienter.co.in.',
      },
    ],
    relatedLinks: [
      { title: 'How do I add a client?', href: '/help/clients/add' },
      { title: 'How do I collect client reviews?', href: '/help/clients/reviews' },
    ],
    relatedDocs: [
      { title: 'Client Portal Docs', href: '/docs/clients/client-portal' },
    ],
  },

  'clients/reviews': {
    slug: 'clients/reviews',
    title: 'How do I collect client reviews?',
    metaTitle: 'Collect Client Reviews in Clienter | Help Center',
    metaDescription: 'How to ask a client for a review in Clienter, where it appears, and how to reply. Reviews come from the client portal, so they are always from real clients.',
    category: 'Client Management',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Client Management', href: '/help#clients' },
      { label: 'How do I collect client reviews?', href: '/help/clients/reviews' },
    ],
    answer: 'Send your client a link to the finished project in their client portal, and they can leave a star rating and a comment there. The review then appears on your public Clienter page and in the review badge on your website.',
    steps: [
      'Make sure the client has access to the client portal.',
      'Mark the project as Completed.',
      'Open the project and find the Reviews card.',
      'Copy the link, or send it by WhatsApp.',
      'The client opens the link, picks a star rating, and adds a comment if they want to.'
    ],
    sections: [
      {
        id: 'managing-reviews',
        heading: 'After a review comes in',
        level: 2,
        content: 'You get a notification, and the review appears right away on your public page and counts towards your review badge. You can reply to it publicly from the Reviews tab of your business page. You cannot edit, hide, or delete a review.'
      },
      {
        id: 'who-can-review',
        heading: 'Who can leave a review?',
        level: 2,
        content: 'Only the client of the project, from their client portal. One-off projects can be reviewed once, after they are completed. On a retainer, the client can leave a review at any time and update it later.'
      },
      {
        id: 'review-tips',
        heading: 'Tips for getting great reviews',
        level: 2,
        content: 'Ask right after finishing a project, while the experience is fresh. Add a short personal note when you send the link, and mention one thing you enjoyed about the work. If you hear nothing within a week, one friendly reminder is enough.'
      }
    ],
    relatedLinks: [
      { title: 'How do I invite a client to the portal?', href: '/help/clients/portal-invite' },
    ],
    relatedDocs: [
      { title: 'Reviews & Testimonials Docs', href: '/docs/clients/client-reviews' },
    ],
  },

  'clients/limits': {
    slug: 'clients/limits',
    title: 'I\'ve hit my client limit, what do I do?',
    metaTitle: 'Client Limit Reached in Clienter | Help Center',
    metaDescription: 'Reached your client limit on Clienter? See how to check your usage, upgrade your plan, or free up space by removing clients you no longer need.',
    category: 'Client Management',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Client Management', href: '/help#clients' },
      { label: 'I\'ve hit my client limit, what do I do?', href: '/help/clients/limits' },
    ],
    answer: 'When you reach your plan\'s client limit, you cannot add new clients until you either upgrade to a higher plan or delete clients you no longer need.',
    sections: [
      {
        id: 'check-limit',
        heading: 'Checking your current usage',
        level: 2,
        content: 'Go to Settings > Billing to see how many client slots you\'ve used. The pricing page lists the limit for each plan. Every client in your account counts.',
      },
      {
        id: 'option-upgrade',
        heading: 'Option 1: Upgrade your plan',
        level: 2,
        content: 'The fastest solution is to upgrade. Pro raises the client limit and Ultra removes it. Upgrading takes effect instantly, so you can add new clients right away.',
        steps: [
          'Go to Settings > Billing.',
          'Click "Upgrade Plan" and choose Pro or Ultra.',
          'Complete payment. Your new limit is active immediately.',
        ],
      },
      {
        id: 'option-delete',
        heading: 'Option 2: Delete clients you no longer need',
        level: 2,
        content: 'Deleting a client frees up a slot, but it also permanently deletes their projects and the invoices and payments on them. Only do this for clients whose history you do not need.',
        steps: [
          'Go to the Clients page.',
          'Open the client you want to remove, click the menu, and choose "Delete Client".',
          'Type "delete" to confirm. The slot is freed up immediately.',
        ],
        callout: { type: 'warning', text: 'Export or download anything you want to keep before you delete the client. There is no undo.' },
      },
    ],
    relatedLinks: [
      { title: 'What\'s included in each plan?', href: '/help/billing/plans' },
      { title: 'How do I upgrade to Pro or Ultra?', href: '/help/billing/upgrade' },
      { title: 'Can I delete a client?', href: '/help/clients/delete' },
    ],
    relatedDocs: [
      { title: 'Client Management Docs', href: '/docs/clients' },
      { title: 'Pricing Page', href: '/pricing' },
    ],
  },
}

// Append support line to every article's answer
for (const key of Object.keys(HELP_ACCOUNT_BILLING_CLIENTS)) {
  const article = HELP_ACCOUNT_BILLING_CLIENTS[key]
  article.answer += `\n\n${SUPPORT_LINE}`
}
