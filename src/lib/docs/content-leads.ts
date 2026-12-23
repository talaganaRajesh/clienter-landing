import type { DocPage } from './types'

export const LEADS_DOCS: Record<string, DocPage> = {
  'leads': {
    slug: 'leads',
    title: 'Lead Management',
    metaTitle: 'Lead Management — Clienter Docs',
    metaDescription: 'Track every prospect from first contact to signed deal with a visual pipeline, follow-up reminders, file attachments, and lead-source integrations.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Leads', href: '/docs/leads' }
    ],
    sections: [
      {
        id: 'overview',
        heading: 'What is Lead Management?',
        level: 2,
        content: 'Lead management in Clienter is your single workspace for tracking every potential client from the moment they express interest until they sign a deal. Instead of juggling spreadsheets, sticky notes, and scattered WhatsApp chats, you get a visual Kanban pipeline, automatic follow-up reminders, file attachments, location tracking, and meeting scheduling — all in one place.',
        callout: { type: 'tip', text: 'New to Clienter? Start by adding your first five leads manually, then explore the pipeline view to drag them through your sales stages.' }
      },
      {
        id: 'key-features',
        heading: 'Key Features',
        level: 2,
        content: 'Clienter\'s lead management module is built for agencies and freelancers who need speed without complexity. Here is what you get out of the box:',
        steps: [
          'Visual Kanban pipeline with custom stages and drag-and-drop',
          'Follow-up reminders that notify you before a lead goes cold',
          'File attachments — proposals, briefs, contracts — pinned to each lead',
          'Location and GPS tagging for field sales teams',
          'Meeting scheduling directly from the lead card',
          'Star important leads so they always float to the top',
          'Group leads by assignee with the "By Person" view',
          'CSV/Excel import and export for bulk operations',
          'Lead source integrations with Meta Ads, IndiaMART, webhooks, and website forms (Pro and Ultra)'
        ]
      },
      {
        id: 'navigating',
        heading: 'Navigating the Leads Module',
        level: 2,
        content: 'Open the Leads section from the left sidebar in the Clienter dashboard. You will see two primary views: the Pipeline view (Kanban board) and the List view (table). Toggle between them using the icons at the top-right of the leads page. Use the search bar and filters to narrow results by stage, assignee, source, or date range.'
      },
      {
        id: 'lead-card',
        heading: 'Anatomy of a Lead Card',
        level: 2,
        content: 'Every lead in Clienter is a card that stores the prospect\'s name, email, phone number, company, expected deal value, assigned team member, current pipeline stage, source, notes, files, location, and meeting history. Open any card to see a timeline of all interactions, follow-ups, and status changes.',
        callout: { type: 'info', text: 'Deal value is optional but highly recommended — it powers the revenue forecast visible at the top of your pipeline.' }
      },
      {
        id: 'plan-limits',
        heading: 'Lead Limits by Plan',
        level: 2,
        content: 'Each plan includes a set number of active leads. Only leads in an open pipeline stage count, so won, lost, converted, and trashed leads do not. If you hit your cap, close out older leads or upgrade your plan to keep adding new ones. See the pricing page for the current limits on each plan.',
        callout: { type: 'info', text: 'Need more room? Move stale leads to Lost or convert them to free up slots before upgrading.' }
      }
    ],
    faqs: [
      { q: 'Can I use Clienter leads on mobile?', a: 'Yes. The Clienter mobile app gives you full access to your pipeline, lead cards, follow-ups, and file attachments on the go.' },
      { q: 'Is there a way to automatically capture leads?', a: 'On Pro and Ultra you can connect Meta Ads, IndiaMART, a webhook endpoint, or your website to push leads straight into your pipeline.' },
      { q: 'What happens to my leads if I downgrade?', a: 'Nothing is deleted. You keep full editing for 7 days after your paid plan ends. After that, leads above the Free limit become read-only, and you cannot add new ones until you are back under the limit.' }
    ],
    relatedLinks: [
      { title: 'Sales Pipeline', href: '/docs/leads/pipeline' },
      { title: 'Adding Leads', href: '/docs/leads/adding-leads' },
      { title: 'Follow-up Reminders', href: '/docs/leads/follow-ups' },
      { title: 'Lead Limits per Plan', href: '/docs/leads/limits' },
      { title: 'Converting Leads to Clients', href: '/docs/leads/converting' }
    ]
  },

  'leads/pipeline': {
    slug: 'leads/pipeline',
    title: 'Sales Pipeline',
    metaTitle: 'Sales Pipeline — Clienter Docs',
    metaDescription: 'See your whole sales process on Clienter\'s Kanban pipeline. Create custom stages, drag leads between them, and track deal value.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Leads', href: '/docs/leads' },
      { label: 'Sales Pipeline', href: '/docs/leads/pipeline' }
    ],
    sections: [
      {
        id: 'overview',
        heading: 'How the Pipeline Works',
        level: 2,
        content: 'The pipeline is a Kanban-style board where each column represents a stage in your sales process. Leads appear as cards that you drag from one stage to the next as conversations progress. A revenue bar at the top shows the total deal value in each stage so you can spot bottlenecks at a glance.'
      },
      {
        id: 'default-stages',
        heading: 'Default Stages',
        level: 2,
        content: 'Clienter ships with four default stages: New, Contacted, Proposal Sent, and Won. These cover the most common freelancer and agency workflow. You can rename, reorder, or delete any of them and add your own.',
        callout: { type: 'tip', text: 'Keep your pipeline between four and seven stages. Too many stages slow down your team; too few hide where leads actually are.' }
      },
      {
        id: 'custom-stages',
        heading: 'Creating Custom Stages',
        level: 2,
        content: 'Tailor the pipeline to match your unique sales process by adding custom stages.',
        steps: [
          'Open the Pipeline view from the Leads section.',
          'Click the "+ Add Stage" button at the far right of the board.',
          'Enter a stage name (e.g., "Discovery Call", "Negotiation").',
          'Drag the new column to reposition it in the flow.',
          'Click Save to apply the changes.'
        ]
      },
      {
        id: 'drag-drop',
        heading: 'Moving Leads Between Stages',
        level: 2,
        content: 'Click and hold any lead card, then drag it to the target column and release. The stage change is saved instantly and visible to all team members. On mobile, tap the lead card, then use the "Move to" menu to select a new stage.',
        callout: { type: 'info', text: 'Every stage change is logged in the lead\'s activity timeline so you can review the full history later.' }
      },
      {
        id: 'filters',
        heading: 'Filtering and Sorting',
        level: 2,
        content: 'Use the filter bar above the pipeline to narrow cards by assignee, lead source, date range, or deal value range. You can also sort within each column by newest first, oldest first, or highest value. Filters persist across sessions until you clear them.'
      },
      {
        id: 'revenue-forecast',
        heading: 'Revenue Forecast Bar',
        level: 2,
        content: 'At the top of the pipeline, Clienter displays the sum of deal values in each stage. This gives you a real-time snapshot of potential revenue without needing a separate report. Hover over any stage total to see the number of leads contributing to that figure.'
      }
    ],
    faqs: [
      { q: 'Can I have multiple pipelines?', a: 'Currently Clienter supports a single pipeline per workspace. Use custom stages and filters to manage different service lines within the same board.' },
      { q: 'Does dragging a lead trigger any automation?', a: 'Stage changes are logged automatically. Follow-up reminders linked to specific stages will activate when a lead enters that stage.' }
    ],
    relatedLinks: [
      { title: 'Adding Leads', href: '/docs/leads/adding-leads' },
      { title: 'Follow-up Reminders', href: '/docs/leads/follow-ups' },
      { title: 'Converting Leads to Clients', href: '/docs/leads/converting' },
      { title: 'By Person View', href: '/docs/leads/by-person' }
    ]
  },

  'leads/adding-leads': {
    slug: 'leads/adding-leads',
    title: 'Adding Leads Manually',
    metaTitle: 'Adding Leads Manually — Clienter Docs',
    metaDescription: 'Learn how to add new leads to Clienter manually. Enter prospect details, assign a pipeline stage, set a deal value, and assign a team member in seconds.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Leads', href: '/docs/leads' },
      { label: 'Adding Leads', href: '/docs/leads/adding-leads' }
    ],
    sections: [
      {
        id: 'overview',
        heading: 'Adding a New Lead',
        level: 2,
        content: 'You can create a lead from anywhere inside the Leads module. Whether you are in Pipeline view or List view, the "Add Lead" button is always visible in the top-right corner.',
        steps: [
          'Click "Add Lead" to open the new lead form.',
          'Enter the prospect\'s name (required), email, phone number, and company.',
          'Select a pipeline stage — the default is "New".',
          'Optionally set an expected deal value and currency.',
          'Assign the lead to a team member or leave it unassigned.',
          'Add any initial notes, then click "Save".'
        ]
      },
      {
        id: 'required-fields',
        heading: 'Required vs Optional Fields',
        level: 2,
        content: 'Only the lead name is required to create a record. Everything else — email, phone, company, deal value, source, and notes — is optional. That said, filling in at least a phone number or email makes follow-ups much easier down the line.',
        callout: { type: 'tip', text: 'Fill in the lead source field every time. It helps you measure which channels bring the best prospects when you review your pipeline later.' }
      },
      {
        id: 'quick-add',
        heading: 'Quick Add from Mobile',
        level: 2,
        content: 'On a phone, open Leads and tap the "+ New" button at the top of the page. Fill in the details and save the lead.'
      },
      {
        id: 'duplicates',
        heading: 'Avoiding Duplicates',
        level: 2,
        content: 'When you add a lead by hand, Clienter does not check for duplicates, so search the board for the phone number or email first. Leads that arrive through an integration are different: if the same email or phone number is already on your board, the new enquiry can be added to that lead as a note.',
        callout: { type: 'info', text: 'You can turn this on or off for each lead source, under Routing in Leads → Integrations.' }
      }
    ],
    faqs: [
      { q: 'Can I add leads in bulk?', a: 'Yes — use the CSV/Excel import feature to add hundreds of leads at once. See the Import & Export guide for details.' },
      { q: 'Is there a limit to how many leads I can add?', a: 'Yes, each plan has a limit on active leads. Won, lost, and converted leads do not count. The pricing page lists the current numbers.' }
    ],
    relatedLinks: [
      { title: 'Import & Export Leads', href: '/docs/leads/import-export' },
      { title: 'Lead Limits per Plan', href: '/docs/leads/limits' },
      { title: 'Sales Pipeline', href: '/docs/leads/pipeline' },
      { title: 'Follow-up Reminders', href: '/docs/leads/follow-ups' }
    ]
  },

  'leads/import-export': {
    slug: 'leads/import-export',
    title: 'Import & Export Leads',
    metaTitle: 'Import & Export Leads — Clienter Docs',
    metaDescription: 'Import leads into Clienter from a CSV or Excel file, match your columns, and export your leads to Excel or CSV at any time.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Leads', href: '/docs/leads' },
      { label: 'Import & Export', href: '/docs/leads/import-export' }
    ],
    sections: [
      {
        id: 'import-overview',
        heading: 'Importing Leads',
        level: 2,
        content: 'Import a CSV or Excel file to move leads in from a spreadsheet or another CRM.',
        steps: [
          'Go to Leads and choose Import.',
          'Upload your CSV or Excel file. One file can have up to 1,000 rows and be up to 5 MB.',
          'Choose the stage all the leads should go to.',
          'Check how the columns are matched, and change any that are wrong.',
          'Look at the preview, then import.',
          'You see how many leads were added and how many rows were skipped.'
        ],
        callout: { type: 'info', text: 'The import respects your plan\'s active lead limit. If the file has more leads than you have room for, nothing is imported and Clienter tells you how many would fit.' }
      },
      {
        id: 'column-mapping',
        heading: 'Column Mapping Tips',
        level: 3,
        content: 'Clienter matches common column names for you. You can match a column to name, company, email, phone, location, estimated value, source, or notes. Any other column can be kept on the lead as an extra field, or ignored. You do not need to rename anything in your file.'
      },
      {
        id: 'import-rules',
        heading: 'What to Check Before You Import',
        level: 3,
        content: 'Only the name is required, and rows without one are skipped. All leads in a file go to the same stage, so split the file if you need several stages. The import does not look for duplicates, so remove leads you already have from the file first.'
      },
      {
        id: 'export',
        heading: 'Exporting Leads',
        level: 2,
        content: 'Export your leads at any time for backups or reporting.',
        steps: [
          'Go to Leads.',
          'Search or filter if you only want some of them.',
          'Choose Export and pick Excel or CSV.',
          'The file downloads to your device.'
        ],
        callout: { type: 'tip', text: 'The export contains the leads you are looking at. Filter first to get a smaller list.' }
      }
    ],
    faqs: [
      { q: 'Can I import leads from Google Sheets?', a: 'Yes. Download your Google Sheet as a CSV or Excel file first, then import that file.' },
      { q: 'What happens if my file has more leads than my plan allows?', a: 'The file is not imported, and you see how many leads would fit. Shorten the file, close some old leads, or upgrade.' }
    ],
    relatedLinks: [
      { title: 'Adding Leads Manually', href: '/docs/leads/adding-leads' },
      { title: 'Lead Limits per Plan', href: '/docs/leads/limits' },
      { title: 'Lead Source Integrations', href: '/docs/leads/lead-sources' }
    ]
  },

  'leads/follow-ups': {
    slug: 'leads/follow-ups',
    title: 'Follow-up Reminders',
    metaTitle: 'Follow-up Reminders — Clienter Docs',
    metaDescription: 'Set a follow-up reminder on any lead in Clienter and get a push notification and in-app alert when it is time to reach out.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Leads', href: '/docs/leads' },
      { label: 'Follow-up Reminders', href: '/docs/leads/follow-ups' }
    ],
    sections: [
      {
        id: 'overview',
        heading: 'Why Follow-ups Matter',
        level: 2,
        content: 'Most deals are lost not because the prospect said no, but because nobody followed up. Clienter\'s follow-up system lets you attach a reminder to any lead so you get a notification exactly when you need to reach out again. No more checking spreadsheets or relying on memory.'
      },
      {
        id: 'scheduling',
        heading: 'Scheduling a Follow-up',
        level: 2,
        content: 'Set a follow-up reminder in just a few taps.',
        steps: [
          'Open the lead card you want to follow up on.',
          'Tap the "Follow-up" button (clock icon).',
          'Pick a date and time for the reminder.',
          'Optionally add a note describing what to discuss.',
          'Save the reminder.'
        ],
        callout: { type: 'tip', text: 'Use quick-select options like "Tomorrow 10 AM", "In 3 days", or "Next Monday" to schedule common follow-ups without typing a date.' }
      },
      {
        id: 'notifications',
        heading: 'How You Get Notified',
        level: 2,
        content: 'When a follow-up is due, Clienter sends a push notification to your phone (if the mobile app is installed) and displays an in-app badge on the Leads icon. The notification includes the lead name, your note, and a direct link to open the lead card. Overdue follow-ups are highlighted in red on the pipeline so they are impossible to miss.'
      },
      {
        id: 'managing',
        heading: 'Managing Follow-ups',
        level: 2,
        content: 'View all upcoming and overdue follow-ups in the Follow-ups tab on the Leads page. From there you can reschedule, mark as done, or delete any reminder. Completed follow-ups are logged in the lead\'s activity timeline for future reference.',
        callout: { type: 'info', text: 'You can filter the pipeline to show only leads with overdue follow-ups, making it easy to prioritize your day.' }
      },
      {
        id: 'recurring',
        heading: 'Recurring Follow-ups',
        level: 3,
        content: 'For long-cycle prospects, you can set a recurring follow-up — weekly or monthly — so Clienter keeps reminding you until the deal moves forward or you mark the lead as lost.'
      }
    ],
    faqs: [
      { q: 'Can multiple team members get the same follow-up notification?', a: 'Follow-up notifications go to the team member assigned to the lead. If you reassign the lead, future reminders go to the new assignee.' },
      { q: 'Do follow-ups work offline?', a: 'You can schedule follow-ups offline on the mobile app. They sync when you are back online, and notifications fire at the correct time.' }
    ],
    relatedLinks: [
      { title: 'Sales Pipeline', href: '/docs/leads/pipeline' },
      { title: 'Lead Meetings', href: '/docs/leads/lead-meetings' },
      { title: 'Converting Leads to Clients', href: '/docs/leads/converting' }
    ]
  },

  'leads/converting': {
    slug: 'leads/converting',
    title: 'Converting a Lead to a Client',
    metaTitle: 'Converting Leads to Clients — Clienter Docs',
    metaDescription: 'When a lead says yes, convert them to a client in Clienter. Contact details, quotations, contracts and files move with them.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Leads', href: '/docs/leads' },
      { label: 'Converting Leads', href: '/docs/leads/converting' }
    ],
    sections: [
      {
        id: 'overview',
        heading: 'From Lead to Client',
        level: 2,
        content: 'Converting a lead creates a client in your Clients module and links it to the lead. The lead moves to your "Won" stage, so it no longer counts against your active lead limit.'
      },
      {
        id: 'how-to',
        heading: 'How to Convert a Lead',
        level: 2,
        content: 'It takes a few seconds.',
        steps: [
          'Open the lead.',
          'Click "Convert to Client".',
          'Check the details that were filled in from the lead, and add anything missing.',
          'Save. The client is created and the lead is marked as Won.'
        ],
        callout: { type: 'info', text: 'Team members can convert leads too, if they have permission. Your plan\'s client limit applies.' }
      },
      {
        id: 'what-carries-over',
        heading: 'What Carries Over',
        level: 2,
        content: 'The name, phone number, and email go to the new client. Quotations and contracts you made for the lead, the files you uploaded to it, and their answers to a discovery form also move to the client. Notes, follow-ups, and the activity history stay on the lead, which you can still open from the Won stage.'
      },
      {
        id: 'after-conversion',
        heading: 'What to Do After Converting',
        level: 2,
        content: 'Once the client exists you can create projects, send invoices, and turn on the client portal for them. A good next step is to create the first project so you both know what comes next.'
      }
    ],
    faqs: [
      { q: 'Can I undo a conversion?', a: 'No, there is no undo. The lead stays in Won and is locked for editing.' },
      { q: 'Does converting a lead free up my lead limit?', a: 'Yes. Only leads in an open stage count toward your active lead limit, and a converted lead moves to Won.' },
      { q: 'Can I convert a lead without an email address?', a: 'Yes. You can add the email to the client later.' }
    ],
    relatedLinks: [
      { title: 'Sales Pipeline', href: '/docs/leads/pipeline' },
      { title: 'Lead Limits per Plan', href: '/docs/leads/limits' },
      { title: 'Client Management', href: '/docs/clients' }
    ]
  },

  'leads/lead-files': {
    slug: 'leads/lead-files',
    title: 'Attaching Files to Leads',
    metaTitle: 'Lead File Attachments — Clienter Docs',
    metaDescription: 'Attach proposals, briefs, contracts, and reference documents directly to a lead card in Clienter. Keep all prospect-related files in one place.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Leads', href: '/docs/leads' },
      { label: 'Lead Files', href: '/docs/leads/lead-files' }
    ],
    sections: [
      {
        id: 'overview',
        heading: 'Why Attach Files to Leads?',
        level: 2,
        content: 'During the sales process you exchange proposals, requirement briefs, reference images, and contracts. Attaching these files directly to the lead card means your team never has to dig through email or chat to find the latest version.'
      },
      {
        id: 'how-to',
        heading: 'Attaching a File',
        level: 2,
        content: 'Adding files to a lead is straightforward.',
        steps: [
          'Open the lead card.',
          'Scroll to the "Files" section or tap the paperclip icon.',
          'Click "Upload" and select one or more files from your device.',
          'The files appear in the card immediately after upload.'
        ],
        callout: { type: 'info', text: 'Supported formats include PDF, Word, Excel, images (JPG, PNG), and common archive files (ZIP). Individual file size limit is 10 MB.' }
      },
      {
        id: 'managing',
        heading: 'Managing Attached Files',
        level: 2,
        content: 'You can preview images and PDFs directly inside Clienter without downloading. To rename, download, or delete a file, click the three-dot menu next to it. Files are visible to all team members who have access to the lead.'
      },
      {
        id: 'conversion',
        heading: 'Files After Conversion',
        level: 2,
        content: 'When you convert a lead to a client, the files move to the Files tab of the new client. They are no longer listed on the lead.',
        callout: { type: 'tip', text: 'Attach the signed proposal or contract before converting — it becomes the first document in your client\'s file library.' }
      }
    ],
    faqs: [
      { q: 'Is there a total storage limit?', a: 'Yes. Storage depends on your plan. See the pricing page for the current limits.' },
      { q: 'Can I attach files from Google Drive?', a: 'Currently you need to download the file first and then upload it to Clienter. Direct cloud-storage integration is on the roadmap.' }
    ],
    relatedLinks: [
      { title: 'Adding Leads', href: '/docs/leads/adding-leads' },
      { title: 'Converting Leads to Clients', href: '/docs/leads/converting' },
      { title: 'Lead Management Overview', href: '/docs/leads' }
    ]
  },

  'leads/lead-location': {
    slug: 'leads/lead-location',
    title: 'Location & GPS on Leads',
    metaTitle: 'Lead Location & GPS Tracking — Clienter Docs',
    metaDescription: 'Tag leads with a location or GPS pin in Clienter. Ideal for field sales teams who visit prospects and need to track where meetings happened.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Leads', href: '/docs/leads' },
      { label: 'Lead Location', href: '/docs/leads/lead-location' }
    ],
    sections: [
      {
        id: 'overview',
        heading: 'Location Tracking for Leads',
        level: 2,
        content: 'If your agency or freelance work involves field visits — client site walkthroughs, property inspections, on-location shoots — Clienter lets you tag each lead with a physical location. The location is stored on the lead card and visible on a map so your team knows exactly where a prospect is based.'
      },
      {
        id: 'adding-location',
        heading: 'Adding a Location to a Lead',
        level: 2,
        content: 'You can add a location when creating a lead or anytime after.',
        steps: [
          'Open the lead card.',
          'Tap the "Location" field or the map-pin icon.',
          'Either enter an address manually or tap "Use Current Location" to capture your GPS coordinates.',
          'The address and map pin are saved to the lead.'
        ],
        callout: { type: 'tip', text: 'On mobile, "Use Current Location" is the fastest option when you are standing at the prospect\'s office or site.' }
      },
      {
        id: 'viewing',
        heading: 'Viewing Lead Locations',
        level: 2,
        content: 'Each lead card shows the saved address as text and a small embedded map preview. Tap the map to open it in your device\'s default maps app for navigation. On desktop, the map opens in a new browser tab.'
      },
      {
        id: 'use-cases',
        heading: 'Common Use Cases',
        level: 2,
        content: 'Field sales representatives use location to plan route-optimized visit schedules. Event planners tag venue locations to each event lead. Real estate and construction agencies record site coordinates for future reference. Any time physical presence matters, lead location keeps the context right where it belongs — on the lead card.',
        callout: { type: 'info', text: 'Location data is private to your workspace. It is never shared outside your Clienter account.' }
      }
    ],
    faqs: [
      { q: 'Does Clienter track my live location?', a: 'No. Clienter only records a location when you explicitly save one to a lead. There is no background or continuous GPS tracking.' },
      { q: 'Can I change a lead\'s location later?', a: 'Yes. Open the lead card and update the location field at any time.' }
    ],
    relatedLinks: [
      { title: 'Adding Leads', href: '/docs/leads/adding-leads' },
      { title: 'Lead Meetings', href: '/docs/leads/lead-meetings' },
      { title: 'Lead Management Overview', href: '/docs/leads' }
    ]
  },

  'leads/lead-meetings': {
    slug: 'leads/lead-meetings',
    title: 'Scheduling Meetings with Leads',
    metaTitle: 'Lead Meetings — Clienter Docs',
    metaDescription: 'Schedule and track meetings with prospects from inside the lead in Clienter, so the full history of a deal stays in one place.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Leads', href: '/docs/leads' },
      { label: 'Lead Meetings', href: '/docs/leads/lead-meetings' }
    ],
    sections: [
      {
        id: 'overview',
        heading: 'Meetings in the Lead Workflow',
        level: 2,
        content: 'Many deals need more than one call. You can schedule meetings inside the lead, see what is coming up, and look back at past calls.'
      },
      {
        id: 'scheduling',
        heading: 'Creating a Meeting',
        level: 2,
        content: 'Schedule a meeting in a few steps.',
        steps: [
          'Open the lead.',
          'Find the Meetings section and click "Schedule".',
          'Check the title and attendees, which are filled in for you.',
          'Set the date, time, and duration.',
          'Save the meeting.'
        ]
      },
      {
        id: 'reminders',
        heading: 'Meeting Reminders',
        level: 2,
        content: 'Clienter reminds you before each meeting. The default is 15 minutes before. You can change the default in Settings, or set a different time when you edit a meeting on the Meetings page.'
      },
      {
        id: 'history',
        heading: 'Meeting History',
        level: 2,
        content: 'Past meetings stay on the lead below the upcoming ones. Cancelled meetings are marked as cancelled.'
      }
    ],
    faqs: [
      { q: 'Can I sync meetings with Google Calendar?', a: 'Yes. When the workspace owner connects Google Calendar, meetings made in Clienter are added to it.' },
      { q: 'Who can schedule a meeting on a lead?', a: 'Owners, and team members who are allowed to create meetings and manage that lead.' }
    ],
    relatedLinks: [
      { title: 'Follow-up Reminders', href: '/docs/leads/follow-ups' },
      { title: 'Lead Location', href: '/docs/leads/lead-location' },
      { title: 'Converting Leads to Clients', href: '/docs/leads/converting' }
    ]
  },

  'leads/starred-leads': {
    slug: 'leads/starred-leads',
    title: 'Starring Important Leads',
    metaTitle: 'Starred Leads — Clienter Docs',
    metaDescription: 'Star high-priority leads in Clienter so they always stand out in your pipeline. Quickly filter for starred leads to focus on deals that matter most.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Leads', href: '/docs/leads' },
      { label: 'Starred Leads', href: '/docs/leads/starred-leads' }
    ],
    sections: [
      {
        id: 'overview',
        heading: 'What Are Starred Leads?',
        level: 2,
        content: 'Starring a lead is the simplest way to mark it as high-priority. Starred leads display a visible star icon on both the pipeline and list views, making them easy to spot among dozens or hundreds of prospects. Think of it as your personal "hot list" within the pipeline.'
      },
      {
        id: 'how-to',
        heading: 'Starring and Unstarring',
        level: 2,
        content: 'Toggle the star status with a single tap.',
        steps: [
          'In Pipeline or List view, tap the star icon on the lead card.',
          'The star fills in to indicate the lead is now starred.',
          'Tap again to remove the star.'
        ],
        callout: { type: 'tip', text: 'You can also star a lead from inside the lead card detail view using the star icon in the header.' }
      },
      {
        id: 'filtering',
        heading: 'Filtering by Starred',
        level: 2,
        content: 'Use the "Starred" filter in the Leads toolbar to show only starred leads across all pipeline stages. This is especially useful during daily stand-ups or when reviewing your top-priority deals before a call block.'
      },
      {
        id: 'team-visibility',
        heading: 'Team Visibility',
        level: 2,
        content: 'Stars are visible to all team members, not just the person who set them. This makes it a useful signal for the whole team — if a lead is starred, everyone knows it is a priority.',
        callout: { type: 'info', text: 'Stars are a lightweight priority marker. For more nuanced prioritization, combine stars with pipeline stages and deal values.' }
      }
    ],
    faqs: [
      { q: 'Is there a limit to how many leads I can star?', a: 'No. You can star as many leads as you like across all stages.' },
      { q: 'Do starred leads sort to the top?', a: 'By default, starred leads appear at the top within each pipeline column. You can change sorting to override this behavior.' }
    ],
    relatedLinks: [
      { title: 'Sales Pipeline', href: '/docs/leads/pipeline' },
      { title: 'Follow-up Reminders', href: '/docs/leads/follow-ups' },
      { title: 'By Person View', href: '/docs/leads/by-person' }
    ]
  },

  'leads/by-person': {
    slug: 'leads/by-person',
    title: 'By Person View',
    metaTitle: 'Leads By Person View — Clienter Docs',
    metaDescription: 'See all leads grouped by assigned team member with Clienter\'s "By Person" view. Quickly check workload distribution and reassign leads to balance your team.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Leads', href: '/docs/leads' },
      { label: 'By Person', href: '/docs/leads/by-person' }
    ],
    sections: [
      {
        id: 'overview',
        heading: 'What Is the By Person View?',
        level: 2,
        content: 'The "By Person" view reorganizes your leads by assigned team member instead of by pipeline stage. Each person gets a column (or section in list mode) showing all leads assigned to them. Unassigned leads appear in their own group. This view is invaluable for managers who need to check workload balance at a glance.'
      },
      {
        id: 'accessing',
        heading: 'Accessing the View',
        level: 2,
        content: 'Switch to the By Person view from the Leads module.',
        steps: [
          'Open the Leads section from the sidebar.',
          'Click the view toggle in the top-right area.',
          'Select "By Person" from the available views.'
        ]
      },
      {
        id: 'workload',
        heading: 'Checking Workload Distribution',
        level: 2,
        content: 'Each person\'s column shows a count of active leads and the total deal value they are managing. If one team member is overloaded while another has capacity, you can drag leads between columns to reassign them instantly.',
        callout: { type: 'tip', text: 'Review the By Person view during weekly team meetings to ensure leads are evenly distributed and no one is overwhelmed.' }
      },
      {
        id: 'reassigning',
        heading: 'Reassigning Leads',
        level: 2,
        content: 'Drag a lead card from one person\'s column to another to reassign it. The new assignee receives a notification and any future follow-up reminders go to them. You can also reassign from inside the lead card by changing the "Assigned to" field.',
        callout: { type: 'info', text: 'Reassigning a lead does not change its pipeline stage. The lead stays in the same sales stage regardless of who owns it.' }
      }
    ],
    faqs: [
      { q: 'Can I see leads for just one team member?', a: 'Yes. Use the assignee filter in combination with the By Person view, or any other view, to isolate one person\'s leads.' },
      { q: 'What if a lead is not assigned to anyone?', a: 'Unassigned leads appear in an "Unassigned" group at the end of the By Person view so they are easy to spot and claim.' }
    ],
    relatedLinks: [
      { title: 'Sales Pipeline', href: '/docs/leads/pipeline' },
      { title: 'Starred Leads', href: '/docs/leads/starred-leads' },
      { title: 'Lead Management Overview', href: '/docs/leads' }
    ]
  },

  'leads/lead-sources': {
    slug: 'leads/lead-sources',
    title: 'Lead Source Integrations',
    metaTitle: 'Lead Source Integrations — Clienter Docs',
    metaDescription: 'Capture leads automatically from Meta Ads, IndiaMART, webhooks and your website into Clienter. Available on the Pro and Ultra plans.',
    planBadge: 'Pro',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Leads', href: '/docs/leads' },
      { label: 'Lead Sources', href: '/docs/leads/lead-sources' }
    ],
    sections: [
      {
        id: 'overview',
        heading: 'Automatic Lead Capture',
        level: 2,
        content: 'On the Pro and Ultra plans, leads can arrive on your board on their own from ads, marketplaces, and your website. An owner or admin sets this up under Leads → Integrations.',
        planBadge: 'Pro',
        callout: { type: 'info', text: 'Lead source integrations are available on the Pro and Ultra plans. You can upgrade from the Billing page.' }
      },
      {
        id: 'meta-ads',
        heading: 'Meta Lead Ads (Facebook & Instagram)',
        level: 2,
        content: 'Bring in leads from the lead forms on your Facebook and Instagram ads.',
        steps: [
          'Go to Leads → Integrations.',
          'Pick Meta Lead Ads and continue with Facebook.',
          'Allow access to the Pages you want.',
          'Switch on each Page. You can import its recent leads at the same time.',
          'New leads appear on your board within seconds.'
        ],
        planBadge: 'Pro'
      },
      {
        id: 'indiamart',
        heading: 'IndiaMART',
        level: 2,
        content: 'Bring buyer enquiries from IndiaMART to your board.',
        steps: [
          'Go to Leads → Integrations.',
          'Pick IndiaMART.',
          'Paste your CRM key from seller.indiamart.com, under Lead Manager → CRM API.',
          'Create the connection. Clienter checks for new enquiries about every 15 minutes.',
          'For instant delivery, also add the Push URL from the Setup tab in IndiaMART.'
        ],
        planBadge: 'Pro'
      },
      {
        id: 'webhook',
        heading: 'Webhook',
        level: 2,
        content: 'For anything else, use a webhook. It accepts leads from Zapier, Make, Pabbly, a form builder, or your own code.',
        steps: [
          'Go to Leads → Integrations.',
          'Pick Webhook and give it a name.',
          'Copy the URL and paste it into the other tool.',
          'Send at least one of name, email, phone, or message. Other fields are kept on the lead too.',
          'Send a test lead and check the Activity tab.'
        ],
        planBadge: 'Pro'
      },
      {
        id: 'contact-form',
        heading: 'Website Contact Form',
        level: 2,
        content: 'Add one line of code to your website and every enquiry from your existing form is copied to your board. If you have no form, choose "Collect form" on the Leads page to get a hosted form with a link you can share. The hosted form works on every plan.',
        planBadge: 'Pro'
      },
      {
        id: 'more-sources',
        heading: 'More Sources',
        level: 2,
        content: 'Google Ads lead forms, WhatsApp Business, and Instagram messages can be connected from the same page.',
        planBadge: 'Pro'
      },
      {
        id: 'source-tracking',
        heading: 'Tracking Lead Sources',
        level: 2,
        content: 'Leads from an integration are tagged with their source, such as Facebook, IndiaMART, or Website. You can choose the source for each connection. Compare sources to see which channels bring the leads that become clients.'
      }
    ],
    faqs: [
      { q: 'Which plans include lead source integrations?', a: 'Pro and Ultra. On the Free plan you can add leads by hand, import a CSV or Excel file, or share a hosted form link.' },
      { q: 'Is there a delay in lead sync?', a: 'Meta, webhook, and website leads arrive within seconds. IndiaMART enquiries arrive instantly with the Push URL, or within about 15 minutes with the CRM key.' },
      { q: 'Can I customize which pipeline stage new leads land in?', a: 'Yes. Open the connection in Leads → Integrations and set the stage under Routing. You can also set who gets the lead and when to follow up.' },
      { q: 'What happens when I reach my active lead limit?', a: 'New leads are kept, not lost. Make room or upgrade, then release them to your board.' }
    ],
    relatedLinks: [
      { title: 'Sales Pipeline', href: '/docs/leads/pipeline' },
      { title: 'Adding Leads Manually', href: '/docs/leads/adding-leads' },
      { title: 'Lead Limits per Plan', href: '/docs/leads/limits' },
      { title: 'Import & Export Leads', href: '/docs/leads/import-export' }
    ]
  },

  'leads/limits': {
    slug: 'leads/limits',
    title: 'Lead Limits per Plan',
    metaTitle: 'Lead Limits per Plan — Clienter Docs',
    metaDescription: 'How Clienter counts active leads, what happens when you reach your plan\'s lead limit, and how to free up slots without upgrading.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Leads', href: '/docs/leads' },
      { label: 'Lead Limits', href: '/docs/leads/limits' }
    ],
    sections: [
      {
        id: 'overview',
        heading: 'How Lead Limits Work',
        level: 2,
        content: 'Clienter counts the active leads in your workspace to decide whether you can add more. A lead is active while it sits in an open pipeline stage. Won, lost, converted, and trashed leads do not count toward your limit.'
      },
      {
        id: 'plan-breakdown',
        heading: 'Limits by Plan',
        level: 2,
        content: 'Pro includes more active leads than Free, and Ultra has no cap. See the pricing page for the current limits on each plan.',
        callout: { type: 'info', text: 'These limits cover active leads only. Won, lost, and converted leads stay in your account without counting.' }
      },
      {
        id: 'hitting-limit',
        heading: 'What Happens When You Hit the Limit',
        level: 2,
        content: 'When you reach your plan\'s active lead cap, Clienter prevents you from adding new active leads. You will see a message explaining the limit and your options.',
        callout: { type: 'warning', text: 'If you have lead integrations running at your limit, incoming leads are held in the integration log instead of being added to your board. You can retry them after you free up space or upgrade.' }
      },
      {
        id: 'freeing-space',
        heading: 'Freeing Up Lead Slots',
        level: 2,
        content: 'You have several ways to make room without upgrading.',
        steps: [
          'Convert won leads to clients. They stop counting as active.',
          'Move cold leads to a Lost stage. They stop counting toward your limit.',
          'Delete leads that were created by mistake or are no longer relevant.'
        ]
      },
      {
        id: 'upgrading',
        heading: 'Upgrading Your Plan',
        level: 2,
        content: 'If you regularly hit your lead cap, upgrading is the easiest solution. Go to Settings > Billing in the Clienter dashboard or visit app.clienter.co.in to compare plans and upgrade instantly. Your new limit takes effect immediately.'
      },
      {
        id: 'downgrading',
        heading: 'What Happens If You Downgrade',
        level: 3,
        content: 'Your existing leads are never deleted. You keep full editing for 7 days after your paid plan ends. After that, leads above the Free limit become read-only until you upgrade again or bring the count down by closing, converting, or deleting leads.'
      }
    ],
    faqs: [
      { q: 'Do converted clients count as leads?', a: 'No. Once a lead is converted to a client, it no longer counts toward your active lead limit.' },
      { q: 'Do team members affect lead limits?', a: 'No. Lead limits are per workspace, not per user. All team members share the same pool of active leads.' },
      { q: 'Can I buy extra lead slots without upgrading?', a: 'Currently, lead limits are tied to your plan tier. There is no option to purchase additional slots a la carte.' }
    ],
    relatedLinks: [
      { title: 'Lead Management Overview', href: '/docs/leads' },
      { title: 'Converting Leads to Clients', href: '/docs/leads/converting' },
      { title: 'Import & Export Leads', href: '/docs/leads/import-export' },
      { title: 'Lead Source Integrations', href: '/docs/leads/lead-sources' }
    ]
  }
}
