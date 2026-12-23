import type { HelpArticle } from '../docs/types'

export const HELP_INVOICING_TASKS_MEETINGS_MESSAGING: Record<string, HelpArticle> = {
  'invoicing/create': {
    slug: 'invoicing/create',
    title: 'How do I create and send an invoice?',
    metaTitle: 'Create & Send Invoices | Clienter Help',
    metaDescription: 'Learn how to create professional invoices, add line items, apply taxes, and send them to clients directly from Clienter.',
    category: 'Invoicing & Payments',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Invoicing & Payments', href: '/help#invoicing' },
      { label: 'How do I create and send an invoice?', href: '/help/invoicing/create' }
    ],
    answer: 'You can create and send a professional invoice to any client in under a minute. Clienter automatically pulls in your business details, calculates totals, and lets you send the invoice via email — all from one screen.',
    steps: [
      'Open the Clienter app at app.clienter.co.in and go to **Invoices** in the sidebar.',
      'Click **Create Invoice**.',
      'Select a client from your client list, or add a new client on the spot.',
      'Add one or more line items — enter a description, quantity, and rate for each.',
      'If applicable, set a tax rate (GST, VAT, or custom) and any discount.',
      'Choose a due date. Clienter defaults to Net 15, but you can pick any date.',
      'Review the invoice preview to make sure everything looks right.',
      'Click **Send Invoice**. Your client receives the invoice by email with a link to view the invoice. They pay you directly, and you record the payment.'
    ],
    sections: [
      {
        id: 'line-items',
        heading: 'Adding line items',
        level: 2,
        content: 'Each line item has a description, quantity, and unit rate. Use line items to break down deliverables — for example, "Website Design — Homepage" and "Website Design — About Page" as separate items. Clienter calculates the subtotal automatically.'
      },
      {
        id: 'taxes-discounts',
        heading: 'Taxes and discounts',
        level: 2,
        content: 'You can add a percentage-based tax (like 18% GST) or a flat discount to any invoice. Both are reflected in the total before sending. If you always charge the same tax, set a default tax rate in **Settings → Business Details** so it applies automatically.'
      },
      {
        id: 'notes',
        heading: 'Adding notes and terms',
        level: 2,
        content: 'Use the **Notes** field at the bottom of the invoice for payment instructions, bank details, or a thank-you message. The **Terms** field is ideal for late-payment policies or scope clarifications. Both appear on the client-facing invoice.',
        callout: {
          type: 'tip',
          text: 'Set default notes and terms in Settings → Invoice Defaults so you don\'t have to type them every time.'
        }
      }
    ],
    relatedLinks: [
      { title: 'How do I record a payment?', href: '/help/invoicing/record-payment' },
      { title: 'How do payment reminders work?', href: '/help/invoicing/reminders' },
      { title: 'How do I bill clients in a different currency?', href: '/help/invoicing/currency' }
    ],
    relatedDocs: [
      { title: 'Invoicing overview', href: '/docs/invoicing' },
      { title: 'Getting started with Clienter', href: '/docs/getting-started' }
    ]
  },

  'invoicing/record-payment': {
    slug: 'invoicing/record-payment',
    title: 'How do I record a payment?',
    metaTitle: 'Record Invoice Payments | Clienter Help',
    metaDescription: 'Learn how to mark invoices as paid, record partial payments, and keep your payment history accurate in Clienter.',
    category: 'Invoicing & Payments',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Invoicing & Payments', href: '/help#invoicing' },
      { label: 'How do I record a payment?', href: '/help/invoicing/record-payment' }
    ],
    answer: 'When a client pays you, record the payment against the invoice to keep your books up to date. Clienter supports full payments, partial payments, and multiple payment methods.',
    steps: [
      'Go to **Invoices** in the sidebar.',
      'Find the invoice you want to update and click on it to open the detail view.',
      'Click **Record Payment**.',
      'Enter the payment amount. For a full payment, the total auto-fills. For a partial payment, type the amount received.',
      'Select the payment method — bank transfer, UPI, PayPal, cash, or other.',
      'Optionally add a note (e.g., transaction reference number).',
      'Click **Save**. The invoice status updates to **Paid** or **Partially Paid** depending on the amount.'
    ],
    sections: [
      {
        id: 'partial-payments',
        heading: 'Partial payments',
        level: 2,
        content: 'If a client pays in installments, record each payment separately. Clienter tracks the remaining balance and keeps the invoice in a **Partially Paid** state until the full amount is received. You can see a breakdown of all recorded payments in the invoice detail view.'
      },
      {
        id: 'payment-history',
        heading: 'Payment history',
        level: 2,
        content: 'Every recorded payment is logged with the date, amount, method, and any notes. Open any invoice and scroll to the **Payment History** section to see the full record. This is useful for reconciliation and for resolving disputes with clients.'
      },
      {
        id: 'undo-payment',
        heading: 'Deleting a recorded payment',
        level: 3,
        content: 'If you recorded a payment by mistake, open the invoice, find the payment entry in Payment History, and click the delete icon. The invoice balance and status update automatically.',
        callout: {
          type: 'warning',
          text: 'Deleting a payment cannot be undone. Double-check before removing a payment record.'
        }
      }
    ],
    relatedLinks: [
      { title: 'How do I create and send an invoice?', href: '/help/invoicing/create' },
      { title: 'How do payment reminders work?', href: '/help/invoicing/reminders' }
    ],
    relatedDocs: [
      { title: 'Invoicing overview', href: '/docs/invoicing' },
      { title: 'Managing clients', href: '/docs/clients' }
    ]
  },

  'invoicing/reminders': {
    slug: 'invoicing/reminders',
    title: 'How do payment reminders work?',
    metaTitle: 'Invoice Payment Reminders | Clienter Help',
    metaDescription: 'How payment reminders work in Clienter: one automatic email on the invoice due date, plus manual reminders you can send. On Pro and Ultra.',
    category: 'Invoicing & Payments',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Invoicing & Payments', href: '/help#invoicing' },
      { label: 'How do payment reminders work?', href: '/help/invoicing/reminders' }
    ],
    answer: 'On the Pro and Ultra plans, Clienter emails your client one automatic reminder on the day an unpaid invoice is due. You can also send a manual reminder from the invoice.',
    steps: [
      'Add a due date when you create the invoice.',
      'On the due date, Clienter emails the client if the invoice is still unpaid.',
      'To send a manual reminder for any invoice, open the invoice and click **Send Reminder**.'
    ],
    sections: [
      {
        id: 'auto-schedule',
        heading: 'Automatic reminder',
        level: 2,
        content: 'The automatic reminder is sent once per invoice, on its due date, with the invoice PDF attached. It is available on Pro and Ultra.'
      },
      {
        id: 'manual-reminders',
        heading: 'Manual reminders',
        level: 2,
        content: 'Open any unpaid invoice and click **Send Reminder** to email the client right away. This is useful if the due date has passed and you want to follow up. Manual reminders for the same invoice must be at least 6 hours apart, and they need Pro or Ultra.'
      },
    ],
    relatedLinks: [
      { title: 'How do I create and send an invoice?', href: '/help/invoicing/create' },
      { title: 'How does auto-invoicing work for retainers?', href: '/help/invoicing/auto-invoice' }
    ],
    relatedDocs: [
      { title: 'Invoicing overview', href: '/docs/invoicing' }
    ]
  },

  'invoicing/auto-invoice': {
    slug: 'invoicing/auto-invoice',
    title: 'How does auto-invoicing work for retainers?',
    metaTitle: 'Auto-Invoicing for Retainers | Clienter Help',
    metaDescription: 'Set up recurring auto-invoices for retainer clients in Clienter so invoices are created and sent automatically each billing cycle.',
    category: 'Invoicing & Payments',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Invoicing & Payments', href: '/help#invoicing' },
      { label: 'How does auto-invoicing work for retainers?', href: '/help/invoicing/auto-invoice' }
    ],
    answer: 'Auto-invoicing bills your retainer clients for you. Clienter generates the retainer\'s invoice on its billing day each month and emails it to the client. This feature is available on Pro and Ultra plans.',
    steps: [
      'Open the retainer project.',
      'Find the **Auto-invoice** card and click **Set up auto-invoice**.',
      'Check your business details and the client\'s billing details, including the email address.',
      'Add the line items, amounts, and tax.',
      'Set how many days after issue the invoice is due.',
      'Click **Save & enable**.'
    ],
    sections: [
      {
        id: 'how-it-works',
        heading: 'How the cycle works',
        level: 2,
        content: 'On the billing day each month, Clienter generates a new invoice from the details you saved and emails it to the client. The invoice is not marked paid, so record the payment yourself when it arrives.'
      },
      {
        id: 'editing-recurring',
        heading: 'Editing or pausing a recurring invoice',
        level: 2,
        content: 'Open the retainer project and find the Auto-invoice card. Click Edit setup to change the details, or Turn off to stop new invoices. Changes apply to the next invoice, and invoices already sent are not affected. Pausing or ending the retainer also stops auto-invoices.',
        callout: {
          type: 'info',
          text: 'Auto-invoicing is available on Pro and Ultra plans. Free plan users can upgrade at any time from Settings → Billing.'
        }
      }
    ],
    relatedLinks: [
      { title: 'How do I create and send an invoice?', href: '/help/invoicing/create' },
      { title: 'How do payment reminders work?', href: '/help/invoicing/reminders' }
    ],
    relatedDocs: [
      { title: 'Invoicing overview', href: '/docs/invoicing' },
      { title: 'Pricing & plans', href: '/pricing' }
    ]
  },

  'invoicing/currency': {
    slug: 'invoicing/currency',
    title: 'How do I bill clients in a different currency?',
    metaTitle: 'Multi-Currency Invoicing | Clienter Help',
    metaDescription: 'Learn how to create invoices in USD, EUR, GBP, and other currencies for international clients using Clienter.',
    category: 'Invoicing & Payments',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Invoicing & Payments', href: '/help#invoicing' },
      { label: 'How do I bill clients in a different currency?', href: '/help/invoicing/currency' }
    ],
    answer: 'Clienter supports multi-currency invoicing so you can bill international clients in their local currency. Set a default currency per client, or choose a different currency each time you create an invoice.',
    steps: [
      'When creating a new invoice, look for the **Currency** dropdown near the top of the invoice form.',
      'Select the currency you want to bill in — Clienter supports INR, USD, EUR, GBP, AUD, CAD, SGD, AED, and more.',
      'Enter your line item rates in the selected currency. All totals, taxes, and discounts calculate in that currency.',
      'Send the invoice. Your client sees the amount in the currency you chose.'
    ],
    sections: [
      {
        id: 'default-currency',
        heading: 'Setting a default currency per client',
        level: 2,
        content: 'If you always bill a particular client in USD (or any other currency), set it as their default. Go to the client\'s profile, click **Edit**, and choose their preferred currency. Every new invoice for that client pre-selects this currency automatically.'
      },
      {
        id: 'payments',
        heading: 'Receiving payments in foreign currencies',
        level: 2,
        content: 'Clienter generates the invoice in your chosen currency. How you receive the funds depends on your payment method — PayPal handles currency conversion automatically, while bank transfers may require a forex-enabled account. The invoice amount and payment recording stay in the invoiced currency.',
        callout: {
          type: 'info',
          text: 'Clienter does not convert currencies or handle exchange rates. The invoice is issued in the selected currency and payments are recorded in that same currency.'
        }
      }
    ],
    relatedLinks: [
      { title: 'How do I create and send an invoice?', href: '/help/invoicing/create' },
      { title: 'How do I record a payment?', href: '/help/invoicing/record-payment' }
    ],
    relatedDocs: [
      { title: 'Invoicing overview', href: '/docs/invoicing' },
      { title: 'International billing', href: '/docs/invoicing/currency' }
    ]
  },

  'tasks/create-board': {
    slug: 'tasks/create-board',
    title: 'How do I create a task board?',
    metaTitle: 'Create a Task Board | Clienter Help',
    metaDescription: 'Learn how to create a task board in Clienter, set up its stages, and add your first tasks.',
    category: 'Tasks',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Tasks', href: '/help#tasks' },
      { label: 'How do I create a task board?', href: '/help/tasks/create-board' }
    ],
    answer: 'Open **Tasks** and click **New board**. Projects do not need this step, because each one gets its own board the first time you open its Tasks tab. Workspace owners and admins can create boards.',
    steps: [
      'Go to **Tasks** in the sidebar.',
      'Click **New board**.',
      'Enter a name, and a description if you want one.',
      'Pick a color and choose who can see the board.',
      'Create the board. It starts with Backlog, To do, In progress, In review, and Done.',
      'Click **New task** to add your first task.'
    ],
    sections: [
      {
        id: 'columns',
        heading: 'Changing the stages',
        level: 2,
        content: 'Open **Board setup** and go to **Stages**. You can add, rename, color, reorder, and delete stages. A board can have up to 12.'
      },
      {
        id: 'task-details',
        heading: 'Task details',
        level: 2,
        content: 'Click a task to open it. You can add a description, priority, assignees, dates, labels, files, and comments. The description can include a checklist.',
        callout: { type: 'tip', text: 'Set the priority to Urgent, High, Medium, or Low, then filter the board by it.' }
      }
    ],
    relatedLinks: [
      { title: 'How do I share a board with a client?', href: '/help/tasks/share-client' },
      { title: 'How do I set up recurring tasks?', href: '/help/tasks/recurring' }
    ],
    relatedDocs: [
      { title: 'Tasks overview', href: '/docs/tasks' },
      { title: 'Getting started with Clienter', href: '/docs/getting-started' }
    ]
  },

  'tasks/share-client': {
    slug: 'tasks/share-client',
    title: 'How do I share a board with a client?',
    metaTitle: 'Share Task Boards with Clients | Clienter Help',
    metaDescription: 'Learn how to share a Clienter task board with your client so they can follow progress in their portal.',
    category: 'Tasks',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Tasks', href: '/help#tasks' },
      { label: 'How do I share a board with a client?', href: '/help/tasks/share-client' }
    ],
    answer: 'Open the board, click **Add people**, and choose the client. They can then follow the board in their client portal, under Tasks. The client needs portal access first.',
    steps: [
      'Open the board you want to share.',
      'Click **Add people**.',
      'Choose the client. A project board can only be shared with the client of that project.',
      'Pick what they can do: view, comment, or edit.',
      'Turn comments and files on or off for them.',
      'Copy the portal link to the board if you want to send it to them.'
    ],
    sections: [
      {
        id: 'permissions',
        heading: 'Client permission levels',
        level: 2,
        content: '**Can view** lets the client see the board and its tasks. **Can comment** also lets them write comments. **Can edit** also lets them add tasks, edit them, and move them. Clients never see estimates, the trash, or recurring rules.'
      },
      {
        id: 'revoking',
        heading: 'Revoking access',
        level: 2,
        content: 'Open **Board setup**, go to **People**, and remove the client from the board. You can also change their access level there.',
        callout: { type: 'info', text: 'The client sees every task on a shared board. Keep private work on a different board.' }
      }
    ],
    relatedLinks: [
      { title: 'How do I create a task board?', href: '/help/tasks/create-board' },
      { title: 'Can my clients message me?', href: '/help/messaging/client-chat' }
    ],
    relatedDocs: [
      { title: 'Tasks overview', href: '/docs/tasks' },
      { title: 'Sharing boards with clients', href: '/docs/tasks/sharing' }
    ]
  },

  'tasks/recurring': {
    slug: 'tasks/recurring',
    title: 'How do I set up recurring tasks?',
    metaTitle: 'Recurring Tasks | Clienter Help',
    metaDescription: 'Set up tasks in Clienter that repeat daily, on weekdays, weekly, or monthly, and learn how to pause or change them.',
    category: 'Tasks',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Tasks', href: '/help#tasks' },
      { label: 'How do I set up recurring tasks?', href: '/help/tasks/recurring' }
    ],
    answer: 'Recurring tasks add a new card to a board on a schedule: daily, every weekday, weekly, or monthly. Use them for work that repeats, such as monthly reports or site backups.',
    steps: [
      'Open the board and click the recurring tasks button, then **New recurring task**.',
      'Enter the title and any details, such as assignee, priority, and labels.',
      'Choose how often it repeats.',
      'Set the start date, and an end date if you need one.',
      'Choose when each task is due.',
      'Save it.'
    ],
    sections: [
      {
        id: 'how-it-works',
        heading: 'How recurring tasks behave',
        level: 2,
        content: 'Each repeat creates a separate task in the stage you chose. Moving or finishing one does not change the others. You can also have tasks created some days early.'
      },
      {
        id: 'editing',
        heading: 'Editing or stopping a recurring task',
        level: 2,
        content: 'Open the recurring tasks list on the board. You can pause, resume, edit, or delete a recurring task there. Changes apply to future tasks only, and tasks that already exist stay on the board.'
      }
    ],
    relatedLinks: [
      { title: 'How do I create a task board?', href: '/help/tasks/create-board' },
      { title: 'How does auto-invoicing work for retainers?', href: '/help/invoicing/auto-invoice' }
    ],
    relatedDocs: [
      { title: 'Tasks overview', href: '/docs/tasks' }
    ]
  },

  'meetings/schedule': {
    slug: 'meetings/schedule',
    title: 'How do I schedule a meeting?',
    metaTitle: 'Schedule Meetings | Clienter Help',
    metaDescription: 'Learn how to schedule a meeting in Clienter, add attendees and a video link, and change or cancel it later.',
    category: 'Meetings',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Meetings', href: '/help#meetings' },
      { label: 'How do I schedule a meeting?', href: '/help/meetings/schedule' }
    ],
    answer: 'Open **Meetings** and schedule a new meeting. You can link it to a client and a project, invite people, and add a video call link.',
    steps: [
      'Go to **Meetings** in the sidebar and choose to schedule a new meeting.',
      'Enter a title.',
      'Choose the client and project if the meeting is about one.',
      'Set the date, time, and duration.',
      'Add attendees by email, or pick people from your team.',
      'Add a Google Meet link if Google Calendar is connected, or paste a link from another service.',
      'Save the meeting.'
    ],
    sections: [
      {
        id: 'from-client',
        heading: 'Scheduling from a client',
        level: 2,
        content: 'Open the client, go to the **Meetings** tab, and click **Schedule Meeting**. The client is already chosen for you.'
      },
      {
        id: 'invites',
        heading: 'Who gets an invite',
        level: 2,
        content: 'If the workspace owner has connected Google Calendar, Google emails the attendees an invite. If not, Clienter does not send invite emails, so share the meeting link yourself.'
      },
      {
        id: 'rescheduling',
        heading: 'Rescheduling or cancelling',
        level: 2,
        content: 'Open the meeting to edit or cancel it. If the meeting is in Google Calendar, Google emails the change to the attendees.'
      }
    ],
    relatedLinks: [
      { title: 'How do I connect Google Calendar?', href: '/help/meetings/google' },
      { title: 'How do meeting reminders work?', href: '/help/meetings/reminders' }
    ],
    relatedDocs: [
      { title: 'Meetings overview', href: '/docs/meetings' },
      { title: 'Getting started with Clienter', href: '/docs/getting-started' }
    ]
  },

  'meetings/google': {
    slug: 'meetings/google',
    title: 'How do I connect Google Calendar?',
    metaTitle: 'Connect Google Calendar | Clienter Help',
    metaDescription: 'Sync your Google Calendar with Clienter to see all meetings in one place and avoid double-booking. Available on every plan, including Free.',
    category: 'Meetings',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Meetings', href: '/help#meetings' },
      { label: 'How do I connect Google Calendar?', href: '/help/meetings/google' }
    ],
    answer: 'Connect Google Calendar from Settings → Integrations. Meetings you create in Clienter are then added to your Google Calendar, and your Google events show in Clienter, which helps you avoid double-booking. Available on every plan.',
    steps: [
      'Go to Settings → Integrations. You need to be the workspace owner.',
      'Find Google Calendar, tick the consent box, and connect.',
      'Sign in with your Google account and allow access to calendar events.',
      'You are sent back to Clienter. Your Google Calendar events appear in the Meetings view shortly after.'
    ],
    sections: [
      {
        id: 'two-way-sync',
        heading: 'What syncs',
        level: 2,
        content: 'Meetings created, edited, or cancelled in Clienter are updated in Google Calendar. Events from Google Calendar are read about every 15 minutes and shown in Clienter as read-only entries that only you can see. Edits made in Google to a Clienter meeting are not copied back.'
      },
      {
        id: 'disconnecting',
        heading: 'Disconnecting Google Calendar',
        level: 2,
        content: 'Go to Settings → Integrations and disconnect Google Calendar. Existing meetings stay in your calendar, but new ones no longer sync.',
        callout: { type: 'info', text: 'Google Calendar integration is available on every plan, including Free.' }
      }
    ],
    relatedLinks: [
      { title: 'How do I schedule a meeting?', href: '/help/meetings/schedule' },
      { title: 'How do meeting reminders work?', href: '/help/meetings/reminders' }
    ],
    relatedDocs: [
      { title: 'Meetings overview', href: '/docs/meetings' },
      { title: 'Integrations', href: '/docs/integrations' }
    ]
  },

  'meetings/reminders': {
    slug: 'meetings/reminders',
    title: 'How do meeting reminders work?',
    metaTitle: 'Meeting Reminders | Clienter Help',
    metaDescription: 'Learn how Clienter reminds you before scheduled meetings, what the default timing is, and how to change it for a single meeting.',
    category: 'Meetings',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Meetings', href: '/help#meetings' },
      { label: 'How do meeting reminders work?', href: '/help/meetings/reminders' }
    ],
    answer: 'Clienter reminds you before each meeting with an in-app notification, and a push notification if you have push turned on. The default is 15 minutes before, and you can change it.',
    steps: [
      'Go to **Settings**.',
      'Choose your default meeting reminder time and save.',
      'To use a different time for one meeting, change **Reminder** when you create or edit it.'
    ],
    sections: [
      {
        id: 'default-reminders',
        heading: 'Default reminder timing',
        level: 2,
        content: 'By default, the reminder goes out 15 minutes before each meeting. You can change the default in Settings, and new meetings will use it.'
      },
      {
        id: 'per-meeting',
        heading: 'Customizing reminders for a specific meeting',
        level: 2,
        content: 'When creating or editing a meeting, pick its reminder time: 5, 10, 15, or 30 minutes, 1 hour, or 1 day before.',
        callout: {
          type: 'tip',
          text: 'A meeting with a client also shows in their client portal, under Meetings.'
        }
      }
    ],
    relatedLinks: [
      { title: 'How do I schedule a meeting?', href: '/help/meetings/schedule' },
      { title: 'How do I connect Google Calendar?', href: '/help/meetings/google' }
    ],
    relatedDocs: [
      { title: 'Meetings overview', href: '/docs/meetings' }
    ]
  },

  'messaging/start': {
    slug: 'messaging/start',
    title: 'How do I start a conversation?',
    metaTitle: 'Start a Conversation | Clienter Help',
    metaDescription: 'Learn how to message clients and team members in Clienter, and how to send files in a chat.',
    category: 'Messaging',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Messaging', href: '/help#messaging' },
      { label: 'How do I start a conversation?', href: '/help/messaging/start' }
    ],
    answer: 'Open **Messages**, click the new chat button, and choose a teammate or client. A client needs portal access before you can message them.',
    steps: [
      'Go to **Messages** in the sidebar.',
      'Click the new chat button.',
      'Search for a teammate or client and choose them.',
      'Type your message and send it.'
    ],
    sections: [
      {
        id: 'from-client-profile',
        heading: 'Starting from a client',
        level: 2,
        content: 'Open the client and click **Message**. This opens your conversation with them.'
      },
      {
        id: 'attachments',
        heading: 'Sending files',
        level: 2,
        content: 'Click the attach button in the message box, or drag files into the chat. You can send up to 10 files at once. To find them later, click the name of the chat and open **Media & files**.',
        callout: { type: 'tip', text: 'Open the menu on a message to pin it. The pinned message shows at the top of the chat.' }
      }
    ],
    relatedLinks: [
      { title: 'How do group chats work?', href: '/help/messaging/groups' },
      { title: 'Can my clients message me?', href: '/help/messaging/client-chat' }
    ],
    relatedDocs: [
      { title: 'Messaging overview', href: '/docs/messaging' },
      { title: 'Getting started with Clienter', href: '/docs/getting-started' }
    ]
  },

  'messaging/groups': {
    slug: 'messaging/groups',
    title: 'How do group chats work?',
    metaTitle: 'Group Chats | Clienter Help',
    metaDescription: 'Learn how to create a group chat in Clienter with your team and a client, and how to manage who is in it.',
    category: 'Messaging',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Messaging', href: '/help#messaging' },
      { label: 'How do group chats work?', href: '/help/messaging/groups' }
    ],
    answer: 'A group chat brings your teammates, and one client if you want, into a single conversation. The number of groups depends on your plan.',
    steps: [
      'Go to **Messages** and click the new chat button.',
      'Open the group tab.',
      'Choose a project if you want its team and client filled in for you.',
      'Give the group a name.',
      'Pick the team members, and a client if they should join.',
      'Click **Create group**.'
    ],
    sections: [
      {
        id: 'managing-members',
        heading: 'Adding or removing members',
        level: 2,
        content: 'Click the name of the group to open its details. Group admins and the workspace owner can add or remove people. Anyone can leave the group.'
      },
      {
        id: 'notifications',
        heading: 'Group notifications',
        level: 2,
        content: 'You can mute a group for 8 hours, for a week, or always, without leaving it. You are still notified when someone mentions you.',
        callout: { type: 'info', text: 'A client sees only the messages sent after they joined the group.' }
      }
    ],
    relatedLinks: [
      { title: 'How do I start a conversation?', href: '/help/messaging/start' },
      { title: 'Can my clients message me?', href: '/help/messaging/client-chat' }
    ],
    relatedDocs: [
      { title: 'Messaging overview', href: '/docs/messaging' }
    ]
  },

  'messaging/client-chat': {
    slug: 'messaging/client-chat',
    title: 'Can my clients message me?',
    metaTitle: 'Client Messaging | Clienter Help',
    metaDescription: 'Clients with portal access can message you in Clienter. Learn how to turn it on and what they can see.',
    category: 'Messaging',
    breadcrumbs: [
      { label: 'Help', href: '/help' },
      { label: 'Messaging', href: '/help#messaging' },
      { label: 'Can my clients message me?', href: '/help/messaging/client-chat' }
    ],
    answer: 'Yes. A client who has portal access can message you from the **Messages** page of their client portal. You reply from Messages in Clienter.',
    steps: [
      'Open the client and go to the **Client Portal** tab.',
      'Turn on portal access and send the client their login.',
      'The client signs in to the portal and opens **Messages**.',
      'You are notified when they write to you.'
    ],
    sections: [
      {
        id: 'client-experience',
        heading: 'What clients see',
        level: 2,
        content: 'Clients see only their own portal, with their conversations, projects, invoices, meetings, and any boards you share. They cannot see your other clients or your team chats.'
      },
      {
        id: 'managing-access',
        heading: 'Turning it off',
        level: 2,
        content: 'Messaging is part of portal access and has no separate switch. If you turn off the portal for a client, they can no longer open their messages.'
      }
    ],
    relatedLinks: [
      { title: 'How do I start a conversation?', href: '/help/messaging/start' },
      { title: 'How do I share a board with a client?', href: '/help/tasks/share-client' }
    ],
    relatedDocs: [
      { title: 'Messaging overview', href: '/docs/messaging' },
      { title: 'Client portal messaging', href: '/docs/messaging/portal-chat' }
    ]
  }
}
