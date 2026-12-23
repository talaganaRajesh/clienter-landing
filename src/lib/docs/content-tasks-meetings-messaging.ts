import type { DocPage } from './types'

export const TASKS_MEETINGS_MESSAGING_DOCS: Record<string, DocPage> = {
  // ─── TASKS ───────────────────────────────────────────────────────────

  'tasks': {
    slug: 'tasks',
    title: 'Task Boards',
    metaTitle: 'Task Boards — Clienter Docs',
    metaDescription: 'Plan and track work on Kanban task boards in Clienter. Assign tasks, set priorities and due dates, and share a board with your client.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Tasks', href: '/docs/tasks' },
    ],
    sections: [
      {
        id: 'overview',
        heading: 'What are Task Boards?',
        level: 2,
        content: 'Task boards are Kanban boards for your work. Each board has stages, such as To do, In progress, and Done, and each task is a card that you drag from one stage to the next. Every project has its own board, and you can add standalone boards for work that does not belong to a project.'
      },
      {
        id: 'key-features',
        heading: 'Key features at a glance',
        level: 2,
        content: 'Tasks can have a description, priority, assignees, labels, start and due dates, an estimate in hours, file attachments, and comments. You can also set up recurring tasks, tag a task to a client, and share a board with a client in their portal.',
        callout: { type: 'tip', text: 'Open Group by on a board and choose Client to see its tasks sorted by the client they are for.' }
      },
      {
        id: 'creating-first-board',
        heading: 'Creating your first board',
        level: 2,
        content: 'A project gets its board the first time you open its Tasks tab. To make a standalone board:',
        steps: [
          'Open Tasks in the sidebar.',
          'Click "New board".',
          'Enter a name, and a description if you want one.',
          'Pick a color and choose who can see the board.',
          'Create the board and add your first task.'
        ]
      },
      {
        id: 'navigation',
        heading: 'Finding your boards',
        level: 2,
        content: 'The Tasks page lists every board you can open, grouped by the month it was added. The top of the page shows your number of boards, open tasks, completed tasks, and overdue tasks.'
      }
    ],
    faqs: [
      { q: 'Who can create a board?', a: 'Workspace owners and admins. Team members work on the boards they have been added to.' },
      { q: 'Can I archive a board without deleting it?', a: 'Yes. Open Board setup, go to Settings, and archive the board. You can restore it later from the archived boards on the Tasks page.' }
    ],
    relatedLinks: [
      { title: 'Creating & managing boards', href: '/docs/tasks/boards' },
      { title: 'Task cards', href: '/docs/tasks/cards' },
      { title: 'Custom columns', href: '/docs/tasks/columns' },
      { title: 'Sharing boards with clients', href: '/docs/tasks/sharing' },
    ],
  },

  'tasks/boards': {
    slug: 'tasks/boards',
    title: 'Creating & Managing Boards',
    metaTitle: 'Creating & Managing Task Boards — Clienter Docs',
    metaDescription: 'Learn how to create, rename, archive, and delete task boards in Clienter, and how to choose who can see each one.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Tasks', href: '/docs/tasks' },
      { label: 'Boards', href: '/docs/tasks/boards' },
    ],
    sections: [
      {
        id: 'create-board',
        heading: 'Creating a new board',
        level: 2,
        content: 'Workspace owners and admins can add a standalone board from the Tasks page.',
        steps: [
          'Open Tasks and click "New board".',
          'Enter a name and an optional description.',
          'Pick a color.',
          'Choose who can see it: only the people you add, or everyone in your organization.',
          'Create the board.'
        ],
        callout: { type: 'info', text: 'You do not need to create a board for a project. It gets one the first time you open its Tasks tab.' }
      },
      {
        id: 'rename-describe',
        heading: 'Renaming and describing boards',
        level: 2,
        content: 'Open the board, click "Board setup", and go to Settings. You can change the name, description, and color there.'
      },
      {
        id: 'archive-delete',
        heading: 'Archiving and deleting boards',
        level: 2,
        content: 'Archive a board from Board setup, under Settings. An archived board is read-only. You can find it in the archive on the Tasks page and restore it at any time. A standalone board can also be deleted permanently from the archive. A project board cannot be deleted, only archived and restored.',
        callout: { type: 'warning', text: 'Deleting a board permanently cannot be undone.' }
      },
      {
        id: 'board-settings',
        heading: 'Board settings',
        level: 2,
        content: 'Board setup has four tabs. Stages is where you add and order the stages. Labels holds the labels for this board. People controls which teammates and clients are on it. Settings holds the name, description, color, and archive option, plus a switch that lets team members assign work to each other.'
      }
    ],
    faqs: [
      { q: 'Who can change the board setup?', a: 'Workspace owners and admins.' },
      { q: 'Can I delete a project board?', a: 'No. You can archive it and restore it later.' }
    ],
    relatedLinks: [
      { title: 'Task cards', href: '/docs/tasks/cards' },
      { title: 'Custom columns', href: '/docs/tasks/columns' },
      { title: 'Sharing boards with clients', href: '/docs/tasks/sharing' },
    ],
  },

  'tasks/cards': {
    slug: 'tasks/cards',
    title: 'Task Cards',
    metaTitle: 'Task Cards: Priority, Labels & Assignees — Clienter Docs',
    metaDescription: 'Use task cards in Clienter: set a priority, assign people, add labels, dates, an estimate, files, and comments, and restore deleted tasks.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Tasks', href: '/docs/tasks' },
      { label: 'Cards', href: '/docs/tasks/cards' },
    ],
    sections: [
      {
        id: 'creating-cards',
        heading: 'Creating a task card',
        level: 2,
        content: 'You can add a task to any stage.',
        steps: [
          'Click the add button on a stage, or "New task" at the top of the board.',
          'Enter a title.',
          'Add a description. It can include lists, checklists, and images.',
          'Set the priority, assignees, dates, labels, and files if you need them.',
          'Create the task. Turn on "Create more" to add several in a row.'
        ]
      },
      {
        id: 'labels',
        heading: 'Labels',
        level: 2,
        content: 'Labels are colored tags that belong to one board. Owners and admins manage them in Board setup, under Labels. You can filter a board by label.'
      },
      {
        id: 'priority',
        heading: 'Priority levels',
        level: 2,
        content: 'Each task is Low, Medium, High, or Urgent. You can filter or group a board by priority.'
      },
      {
        id: 'assignee-dates',
        heading: 'Assignees, dates & estimates',
        level: 2,
        content: 'A task can have more than one assignee. You can set a start date and a due date, and add an estimate in hours. A task that is past its due date and not finished is marked as overdue.'
      },
      {
        id: 'comments',
        heading: 'Card comments',
        level: 2,
        content: 'Open a task to comment on it. You can mention people with @, reply to a comment, and edit or delete your own comments. The Activity list shows what has changed on the task.'
      },
      {
        id: 'card-actions',
        heading: 'Moving and deleting tasks',
        level: 2,
        content: 'Drag a card to another stage, or change its stage inside the task. When you delete a task it goes to the trash for that board. From there you can restore it with its comments and activity, or delete it permanently.'
      }
    ],
    faqs: [
      { q: 'Can I assign a task to a client?', a: 'Yes, if the client has been added to that board.' },
      { q: 'Can I see tasks in other ways?', a: 'Yes. Each board has Board, List, and Calendar views, and you can group tasks by stage, assignee, priority, or client.' }
    ],
    relatedLinks: [
      { title: 'Task file attachments', href: '/docs/tasks/files' },
      { title: 'Recurring tasks', href: '/docs/tasks/recurring' },
      { title: 'Client-tagged tasks', href: '/docs/tasks/client-tags' },
    ],
  },

  'tasks/columns': {
    slug: 'tasks/columns',
    title: 'Board Stages & Drag-Drop Ordering',
    metaTitle: 'Board Stages & Drag-Drop Ordering — Clienter Docs',
    metaDescription: 'Set up the stages on a Clienter task board: add, rename, reorder, and delete them, and set a limit on how many tasks a stage should hold.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Tasks', href: '/docs/tasks' },
      { label: 'Columns', href: '/docs/tasks/columns' },
    ],
    sections: [
      {
        id: 'default-columns',
        heading: 'Default stages',
        level: 2,
        content: 'A new board starts with five stages: Backlog, To do, In progress, In review, and Done. You can change all of them.'
      },
      {
        id: 'add-rename',
        heading: 'Adding and renaming stages',
        level: 2,
        content: 'Owners and admins manage stages in Board setup.',
        steps: [
          'Open the board and click "Board setup".',
          'Go to Stages.',
          'Add a stage, or click a name to change it.',
          'Pick a color.',
          'Choose the status it counts as, so Clienter knows which tasks are finished.'
        ]
      },
      {
        id: 'reorder',
        heading: 'Drag-and-drop reordering',
        level: 2,
        content: 'Drag a stage by its handle to move it, either on the board or in Board setup. Drag a card to move it to another stage or to change its place in the list. Cards can be dragged when the board is grouped by stage.'
      },
      {
        id: 'column-limits',
        heading: 'Work-in-progress limits',
        level: 2,
        content: 'You can give a stage a task limit in Board setup. The stage shows its task count against the limit and is marked when it goes over. The limit is a warning only, so you can still add tasks.'
      }
    ],
    faqs: [
      { q: 'Is there a limit on the number of stages?', a: 'A board can have up to 12 stages.' },
      { q: 'What happens to tasks when I delete a stage?', a: 'If the stage has tasks in it, you choose another stage and they move there.' }
    ],
    relatedLinks: [
      { title: 'Task Boards overview', href: '/docs/tasks' },
      { title: 'Task cards', href: '/docs/tasks/cards' },
    ],
  },

  'tasks/sharing': {
    slug: 'tasks/sharing',
    title: 'Sharing Boards with Clients',
    metaTitle: 'Share Task Boards with Clients — Clienter Docs',
    metaDescription: 'Share a Clienter task board with your client in their portal. Choose whether they can view, comment, or edit, and what stays private.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Tasks', href: '/docs/tasks' },
      { label: 'Sharing', href: '/docs/tasks/sharing' },
    ],
    sections: [
      {
        id: 'why-share',
        heading: 'Why share boards with clients?',
        level: 2,
        content: 'A shared board lets your client check progress for themselves, so you spend less time writing status updates. They open it in their client portal, under Tasks.'
      },
      {
        id: 'access-levels',
        heading: 'Access levels: view, comment, edit',
        level: 2,
        content: 'You choose one level for each client. "Can view" lets them see the board and its tasks. "Can comment" also lets them write comments and reply to your team. "Can edit" also lets them add tasks, edit them, and move them between stages. You can turn comments and files on or off for each client separately.',
        callout: { type: 'info', text: 'Clients never see the trash, estimates, recurring rules, or the email addresses of your team.' }
      },
      {
        id: 'how-to-share',
        heading: 'How to share a board',
        level: 2,
        content: 'You need portal access turned on for the client before they can see the board.',
        steps: [
          'Open the board and click "Add people".',
          'Choose the client.',
          'Set what they can do: view, comment, or edit.',
          'Turn comments and files on or off.',
          'Copy the portal link to the board if you want to send it to them.'
        ],
        callout: { type: 'info', text: 'A project board can only be shared with the client of that project.' }
      },
      {
        id: 'revoke-access',
        heading: 'Revoking or changing access',
        level: 2,
        content: 'Open the People tab in Board setup. You can change the access level at any time or remove the client from the board.'
      }
    ],
    faqs: [
      { q: 'Can I share one task instead of a whole board?', a: 'No. Sharing works for the whole board, so keep private work on a board that is not shared.' },
      { q: 'How does the client open the board?', a: 'They sign in to their client portal and open Tasks. The portal link takes them straight to the board after they sign in.' }
    ],
    relatedLinks: [
      { title: 'Client portal messaging', href: '/docs/messaging/portal-chat' },
      { title: 'Task Boards overview', href: '/docs/tasks' },
    ],
  },

  'tasks/recurring': {
    slug: 'tasks/recurring',
    title: 'Recurring Tasks',
    metaTitle: 'Recurring Tasks — Daily, Weekly & Monthly — Clienter Docs',
    metaDescription: 'Set up recurring tasks in Clienter that repeat daily, on weekdays, weekly, or monthly, and choose how early each one is created.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Tasks', href: '/docs/tasks' },
      { label: 'Recurring', href: '/docs/tasks/recurring' },
    ],
    sections: [
      {
        id: 'overview',
        heading: 'What are recurring tasks?',
        level: 2,
        content: 'A recurring task adds a new card to a board on a schedule. Use it for work that repeats, such as weekly backups, monthly reports, or plugin updates.'
      },
      {
        id: 'setup',
        heading: 'Setting up a recurring task',
        level: 2,
        content: 'You can start from the Repeat option in the New task window, or from the recurring tasks button on the board.',
        steps: [
          'Click the recurring tasks button on the board and choose "New recurring task".',
          'Enter the title and any details, such as stage, priority, assignee, client, and labels.',
          'Choose how often it repeats: daily, every weekday, weekly on the days you pick, or monthly on a date.',
          'Set a start date, and an end date if you need one.',
          'Choose when it is due: the same day, or a number of days later.',
          'Save it.'
        ]
      },
      {
        id: 'work-ahead',
        heading: 'Creating tasks early',
        level: 2,
        content: 'By default a card is created on its day. "Create ahead" adds it some days earlier, so your team can plan. "Let me work ahead" creates the next card as soon as you finish the current one.'
      },
      {
        id: 'managing',
        heading: 'Editing and stopping recurrence',
        level: 2,
        content: 'Open the recurring tasks list on the board to pause, resume, edit, or delete a recurring task. Changes apply to future cards only. Cards that already exist stay as they are.'
      }
    ],
    faqs: [
      { q: 'Can a recurring task stop on its own?', a: 'Yes. Set an end date and no new cards are created after it.' },
      { q: 'What happens if I delete a recurring task?', a: 'No new cards are created. The cards it already made stay on the board.' }
    ],
    relatedLinks: [
      { title: 'Task cards', href: '/docs/tasks/cards' },
      { title: 'Client-tagged tasks', href: '/docs/tasks/client-tags' },
    ],
  },

  'tasks/files': {
    slug: 'tasks/files',
    title: 'Task File Attachments',
    metaTitle: 'Task File Attachments — Clienter Docs',
    metaDescription: 'Attach files to tasks in Clienter so designs, documents, and images sit with the work. Learn who can add, download, and remove them.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Tasks', href: '/docs/tasks' },
      { label: 'Files', href: '/docs/tasks/files' },
    ],
    sections: [
      {
        id: 'attaching-files',
        heading: 'Attaching files to a task',
        level: 2,
        content: 'You can add files when you create a task or later.',
        steps: [
          'Open the task.',
          'Go to the Files section.',
          'Choose the files from your device.',
          'Wait for the upload to finish. The file then appears on the task.'
        ]
      },
      {
        id: 'limits',
        heading: 'Storage',
        level: 2,
        content: 'Files on tasks count toward the storage of your workspace. See the pricing page for the storage on each plan.'
      },
      {
        id: 'managing-attachments',
        heading: 'Downloading and removing files',
        level: 2,
        content: 'Download a file from the Files section of the task. You can also remove it there. Removing a file is permanent.'
      }
    ],
    faqs: [
      { q: 'Can clients see task files?', a: 'Yes, when the board is shared with them and files are turned on for that client.' },
      { q: 'Can clients upload files?', a: 'A client who can edit the board can attach files, as long as files are turned on. They can remove only the files they added.' }
    ],
    relatedLinks: [
      { title: 'File sharing in chat', href: '/docs/messaging/attachments' },
      { title: 'Task cards', href: '/docs/tasks/cards' },
    ],
    planBadge: 'Free',
  },

  'tasks/client-tags': {
    slug: 'tasks/client-tags',
    title: 'Client-Tagged Tasks & "By Client" Grouping',
    metaTitle: 'Client-Tagged Tasks — Clienter Docs',
    metaDescription: 'Tag a task to a client in Clienter, then filter or group a board by client to see whose work is whose.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Tasks', href: '/docs/tasks' },
      { label: 'Client Tags', href: '/docs/tasks/client-tags' },
    ],
    sections: [
      {
        id: 'what-are-client-tags',
        heading: 'What are client tags?',
        level: 2,
        content: 'A client tag shows which client a task is for. It is a label for your team only. It does not give the client access to the task or the board.'
      },
      {
        id: 'tagging-tasks',
        heading: 'Tagging a task to a client',
        level: 2,
        content: 'You can set the client when you create a task or change it later.',
        steps: [
          'Open the task.',
          'Click the Client field.',
          'Choose the client.',
          'Save the task.'
        ]
      },
      {
        id: 'by-client-view',
        heading: 'Grouping a board by client',
        level: 2,
        content: 'Open the board, click Group by, and choose Client. The tasks on that board are sorted under each client. You can also filter the board to one client, or to tasks with no client.',
        callout: { type: 'info', text: 'Grouping and filters work inside one board. They do not combine tasks from several boards.' }
      }
    ],
    faqs: [
      { q: 'Can I tag a task to more than one client?', a: 'No. A task has one client tag. If the work is for several clients, create a task for each.' },
      { q: 'What happens to the tag if I delete the client?', a: 'The task stays on the board and the client tag is removed.' }
    ],
    relatedLinks: [
      { title: 'Task Boards overview', href: '/docs/tasks' },
      { title: 'Meetings linked to leads', href: '/docs/meetings/lead-meetings' },
    ],
  },

  // ─── MEETINGS ────────────────────────────────────────────────────────

  'meetings': {
    slug: 'meetings',
    title: 'Meetings & Calendar',
    metaTitle: 'Meetings & Calendar — Clienter Docs',
    metaDescription: 'Schedule and manage client meetings in Clienter. See them in a list, week, or month view, and link them to clients, projects, and leads.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Meetings', href: '/docs/meetings' },
    ],
    sections: [
      {
        id: 'overview',
        heading: 'Meetings in Clienter',
        level: 2,
        content: 'Clienter keeps your meetings next to the client, project, or lead they are about. You can schedule a call, invite people, add a meeting link, and get a reminder before it starts.'
      },
      {
        id: 'calendar-view',
        heading: 'Calendar views',
        level: 2,
        content: 'The Meetings page has three views: a list of upcoming meetings, a week, and a month. If the workspace owner has connected Google Calendar, their Google events appear too. Only the owner can see those, and they can be hidden.'
      },
      {
        id: 'quick-actions',
        heading: 'Quick actions',
        level: 2,
        content: 'Click a meeting to see its details. From there you can join the call, edit the meeting, or cancel it. When a meeting is in progress, a banner at the top of the page lets you join it.'
      },
      {
        id: 'meeting-notes',
        heading: 'Notes and recordings',
        level: 2,
        content: 'Add an agenda in the Description field when you schedule a meeting. Afterward you can share notes and a recording link with the client. They see both in their client portal, under Meetings.'
      }
    ],
    faqs: [
      { q: 'Can my team members see meetings?', a: 'A team member needs the Meetings permission. They then see the meetings for the projects they work on, or for all projects if you allow that.' }
    ],
    relatedLinks: [
      { title: 'Creating & managing meetings', href: '/docs/meetings/scheduling' },
      { title: 'Google Calendar integration', href: '/docs/meetings/google-calendar' },
      { title: 'Meeting reminders', href: '/docs/meetings/reminders' },
      { title: 'Meetings linked to leads', href: '/docs/meetings/lead-meetings' },
    ],
  },

  'meetings/scheduling': {
    slug: 'meetings/scheduling',
    title: 'Creating & Managing Meetings',
    metaTitle: 'Creating & Managing Meetings — Clienter Docs',
    metaDescription: 'Learn how to create, edit, reschedule, and cancel meetings in Clienter, add attendees, and include a video call link.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Meetings', href: '/docs/meetings' },
      { label: 'Scheduling', href: '/docs/meetings/scheduling' },
    ],
    sections: [
      {
        id: 'create-meeting',
        heading: 'Creating a meeting',
        level: 2,
        content: 'Schedule a meeting from the Meetings page.',
        steps: [
          'Open Meetings and choose to schedule a new meeting.',
          'Enter a title.',
          'Choose the client and project if the meeting is about one.',
          'Set the date, time, and duration.',
          'Add attendees by email, or pick people from your team.',
          'Add a description, a meeting link, and a reminder time.',
          'Save the meeting.'
        ],
        callout: { type: 'info', text: 'You can also start from the page of a client, a project, or a lead. The meeting is then linked to it for you.' }
      },
      {
        id: 'editing',
        heading: 'Editing and rescheduling',
        level: 2,
        content: 'Open the meeting and click Edit to change any detail, including the date and time. If the meeting is in Google Calendar, it is updated there and Google emails the attendees.'
      },
      {
        id: 'cancel',
        heading: 'Cancelling a meeting',
        level: 2,
        content: 'Open the meeting and cancel it. It leaves your calendar and its reminder stops. If it is in Google Calendar, it is removed there and Google emails the attendees.'
      },
      {
        id: 'video-links',
        heading: 'Adding video call links',
        level: 2,
        content: 'If Google Calendar is connected, Clienter can create a Google Meet link for the meeting. You can also paste a link from any other service, such as Zoom.'
      }
    ],
    relatedLinks: [
      { title: 'Google Calendar integration', href: '/docs/meetings/google-calendar' },
      { title: 'Meeting reminders', href: '/docs/meetings/reminders' },
    ],
  },

  'meetings/google-calendar': {
    slug: 'meetings/google-calendar',
    title: 'Google Calendar + Meet Integration',
    metaTitle: 'Google Calendar & Meet Integration — Clienter Docs',
    metaDescription: 'Add Clienter meetings to Google Calendar with Google Meet links, and see your Google events in Clienter. Available on every plan, including Free.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Meetings', href: '/docs/meetings' },
      { label: 'Google Calendar', href: '/docs/meetings/google-calendar' },
    ],
    planBadge: 'Free',
    sections: [
      {
        id: 'overview',
        heading: 'What the integration does',
        level: 2,
        content: 'Meetings you create in Clienter are added to your Google Calendar, with a Google Meet link if you want one. Events from your Google Calendar show up in Clienter too, so you can see your whole schedule in one place.',
        callout: { type: 'info', text: 'This integration is available on every plan, including Free.' }
      },
      {
        id: 'setup',
        heading: 'Connecting your Google account',
        level: 2,
        content: 'The workspace owner connects the calendar.',
        steps: [
          'Go to Settings > Integrations.',
          'Find Google Calendar, tick the consent box, and connect.',
          'Sign in to your Google account and allow access to calendar events.',
          'You are sent back to Clienter, and your Google events start to appear.'
        ]
      },
      {
        id: 'sync-settings',
        heading: 'What syncs, and in which direction',
        level: 2,
        content: 'Meetings you create, edit, or cancel in Clienter are updated in Google Calendar. Events from Google are read about every 15 minutes and shown in Clienter as read-only entries that only you can see. To change a Clienter meeting, change it in Clienter, because edits made to it in Google are not copied back. Clienter uses the main calendar of the account you connect.'
      },
      {
        id: 'meet-links',
        heading: 'Google Meet links',
        level: 2,
        content: 'The Google Meet option is on by default when you create a meeting. The link is added to the meeting in Clienter and to the calendar invite. Google emails the invite to everyone whose email address you added.'
      },
      {
        id: 'disconnect',
        heading: 'Disconnecting the integration',
        level: 2,
        content: 'Go to Settings > Integrations and disconnect Google Calendar. Meetings already in your calendar stay there, but new ones no longer sync. You can reconnect at any time.'
      }
    ],
    faqs: [
      { q: 'Do my teammates need to connect their calendars?', a: 'No. Only the workspace owner connects. Add a teammate\'s email to a meeting and Google sends them the invite.' },
      { q: 'Will deleting an event in Google Calendar also delete it in Clienter?', a: 'If the event came from Google, its copy in Clienter is removed at the next sync. A meeting made in Clienter has to be cancelled in Clienter.' }
    ],
    relatedLinks: [
      { title: 'Creating & managing meetings', href: '/docs/meetings/scheduling' },
      { title: 'Meeting reminders', href: '/docs/meetings/reminders' },
    ],
  },

  'meetings/reminders': {
    slug: 'meetings/reminders',
    title: 'Meeting Reminders & Notifications',
    metaTitle: 'Meeting Reminders & Notifications — Clienter Docs',
    metaDescription: 'How meeting reminders work in Clienter: the default timing, how to change it for all meetings or a single meeting, and where the reminders appear.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Meetings', href: '/docs/meetings' },
      { label: 'Reminders', href: '/docs/meetings/reminders' },
    ],
    sections: [
      {
        id: 'default-reminders',
        heading: 'Default reminders',
        level: 2,
        content: 'Clienter reminds you 15 minutes before every meeting by default. The reminder appears in your in-app notifications, and as a push notification on devices where you have turned push on.',
      },
      {
        id: 'custom-reminders',
        heading: 'Customizing reminder timing',
        level: 2,
        content: 'You can change the default reminder time in Settings. New meetings you create start with that time.',
      },
      {
        id: 'channels',
        heading: 'Notification channels',
        level: 2,
        content: 'Meeting reminders always appear in your in-app notifications. If push notifications are enabled on your device, you also get a push. Push depends on your browser or phone, so keep it allowed for Clienter if you rely on it.',
        callout: { type: 'tip', text: 'Install the app on your phone and allow notifications so reminders reach you when you are away from your desk.' },
      },
      {
        id: 'per-meeting',
        heading: 'Per-meeting reminder overrides',
        level: 3,
        content: 'Set the reminder for one meeting when you create or edit it. Choose 5, 10, 15, or 30 minutes, 1 hour, or 1 day before. This only affects that meeting.',
      },
    ],
    faqs: [
      { q: 'Do attendees also receive reminders?', a: 'Team members who are attendees are reminded inside Clienter. Clienter does not email meeting reminders.' },
    ],
    relatedLinks: [
      { title: 'Notification settings', href: '/docs/messaging/notifications' },
      { title: 'Creating & managing meetings', href: '/docs/meetings/scheduling' },
    ],
  },

  'meetings/lead-meetings': {
    slug: 'meetings/lead-meetings',
    title: 'Meetings Linked to Leads',
    metaTitle: 'Meetings Linked to Leads — Clienter Docs',
    metaDescription: 'Schedule meetings with a lead from inside the lead in Clienter, and see every upcoming and past call with them in one place.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Meetings', href: '/docs/meetings' },
      { label: 'Lead Meetings', href: '/docs/meetings/lead-meetings' },
    ],
    sections: [
      {
        id: 'why-link',
        heading: 'Why link meetings to leads?',
        level: 2,
        content: 'A deal often takes several calls. When the meetings are on the lead, you can see what is coming up and what has already happened without searching your calendar.'
      },
      {
        id: 'linking',
        heading: 'How to schedule a meeting with a lead',
        level: 2,
        content: 'Start from the lead and the meeting is linked to it.',
        steps: [
          'Open the lead.',
          'Find the Meetings section and click "Schedule".',
          'Check the title and the attendees. The name and email address of the lead are filled in for you.',
          'Set the date, time, and duration.',
          'Save the meeting.'
        ],
        callout: { type: 'tip', text: 'Remove the email address of the lead from the attendees if the call is only for your team.' }
      },
      {
        id: 'lead-profile',
        heading: 'Viewing meetings on a lead',
        level: 2,
        content: 'The Meetings section of the lead lists upcoming meetings first, then past ones. You can join, edit, or cancel a meeting from there. The same meeting also appears on the Meetings page.'
      }
    ],
    faqs: [
      { q: 'Can I link one meeting to several leads?', a: 'No. A meeting belongs to one lead.' },
      { q: 'Is the lead invited automatically?', a: 'Their email address is added to the attendees for you, and you can remove it before you save. Google emails the invite if Google Calendar is connected.' }
    ],
    relatedLinks: [
      { title: 'Meetings & Calendar overview', href: '/docs/meetings' },
      { title: 'Client-tagged tasks', href: '/docs/tasks/client-tags' },
    ],
  },

  // ─── MESSAGING ───────────────────────────────────────────────────────

  'messaging': {
    slug: 'messaging',
    title: 'Messaging & Chat',
    metaTitle: 'Messaging & Chat — Clienter Docs',
    metaDescription: 'Chat with your team and clients inside Clienter. Send files and voice messages, create groups, and talk to clients in their portal.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Messaging', href: '/docs/messaging' },
    ],
    sections: [
      {
        id: 'overview',
        heading: 'Messaging in Clienter',
        level: 2,
        content: 'Messages keeps your team and client conversations in Clienter. You can chat one to one, create a group, and talk to clients who sign in to the client portal.'
      },
      {
        id: 'key-features',
        heading: 'Key features',
        level: 2,
        content: 'You can reply to a message, react with an emoji, mention people with @, pin a message, and send files or voice messages of up to 5 minutes. You can edit your own message for 15 minutes after you send it, and delete it for everyone within 48 hours.'
      },
      {
        id: 'getting-started',
        heading: 'Getting started',
        level: 2,
        content: 'Send your first message in a few steps.',
        steps: [
          'Open Messages in the sidebar.',
          'Click the new chat button.',
          'Choose a teammate or a client, or switch to the group tab.',
          'Type your message and send it.'
        ]
      },
      {
        id: 'search',
        heading: 'Searching messages',
        level: 2,
        content: 'Use the search box at the top of Messages to find chats and messages. You can also filter the list to unread, client, team, or group chats.'
      }
    ],
    relatedLinks: [
      { title: 'Group chats & DMs', href: '/docs/messaging/conversations' },
      { title: 'Real-time messaging', href: '/docs/messaging/realtime' },
      { title: 'File sharing in chat', href: '/docs/messaging/attachments' },
      { title: 'Client portal messaging', href: '/docs/messaging/portal-chat' },
      { title: 'Notifications', href: '/docs/messaging/notifications' },
    ],
  },

  'messaging/conversations': {
    slug: 'messaging/conversations',
    title: 'Group Chats & DMs',
    metaTitle: 'Group Chats & Direct Messages — Clienter Docs',
    metaDescription: 'Start one-to-one chats and project groups in Clienter. Learn how to add or remove people, mute a chat, and leave a group.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Messaging', href: '/docs/messaging' },
      { label: 'Conversations', href: '/docs/messaging/conversations' },
    ],
    sections: [
      {
        id: 'direct-messages',
        heading: 'Direct messages',
        level: 2,
        content: 'Click the new chat button in Messages and choose a teammate or a client. A client needs portal access before you can message them.'
      },
      {
        id: 'group-chats',
        heading: 'Creating a group chat',
        level: 2,
        content: 'A group can include your teammates and one client.',
        steps: [
          'Click the new chat button and open the group tab.',
          'Choose a project if you want its team and client filled in for you.',
          'Give the group a name, and a description if you want one.',
          'Pick the team members.',
          'Add a client if they should be in the group.',
          'Create the group.'
        ],
        callout: { type: 'info', text: 'A client sees only the messages sent after they joined. The number of groups depends on your plan. See the pricing page.' }
      },
      {
        id: 'managing-groups',
        heading: 'Managing group members',
        level: 2,
        content: 'Click the name of the group to open its details. Group admins and the workspace owner can add or remove people and change the name and description.'
      },
      {
        id: 'muting',
        heading: 'Muting, archiving, and leaving',
        level: 2,
        content: 'You can mute a chat for 8 hours, for a week, or always. You can also pin a chat to the top of the list or archive it. You can leave a group from its details. A direct message cannot be left, but you can archive it.'
      }
    ],
    faqs: [
      { q: 'Can a group include more than one client?', a: 'No. A group can include people from one client only, so clients never see each other.' },
      { q: 'Can I turn a direct message into a group?', a: 'No. Create a new group and add the people you need.' }
    ],
    relatedLinks: [
      { title: 'Real-time messaging', href: '/docs/messaging/realtime' },
      { title: 'Client portal messaging', href: '/docs/messaging/portal-chat' },
    ],
  },

  'messaging/realtime': {
    slug: 'messaging/realtime',
    title: 'Real-Time Messaging',
    metaTitle: 'Typing Indicators & Read Receipts — Clienter Docs',
    metaDescription: 'How live chat works in Clienter: when messages arrive, what the ticks mean, and how to see who is typing or online.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Messaging', href: '/docs/messaging' },
      { label: 'Real-Time', href: '/docs/messaging/realtime' },
    ],
    sections: [
      {
        id: 'instant-delivery',
        heading: 'Message delivery',
        level: 2,
        content: 'New messages appear in an open chat without a refresh. If a message cannot be sent, it is marked as not sent and you can tap it to try again.'
      },
      {
        id: 'typing-indicators',
        heading: 'Typing indicators',
        level: 2,
        content: 'When someone is typing, their name appears at the top of the chat.'
      },
      {
        id: 'read-receipts',
        heading: 'Read receipts',
        level: 2,
        content: 'Ticks on your message show that it was sent, delivered, and read. In a group, it counts as read once everyone has read it.'
      },
      {
        id: 'online-presence',
        heading: 'Online status',
        level: 2,
        content: 'At the top of a direct message you can see if the other person is online, or when they were last seen.'
      }
    ],
    relatedLinks: [
      { title: 'Messaging overview', href: '/docs/messaging' },
      { title: 'Notifications', href: '/docs/messaging/notifications' },
    ],
  },

  'messaging/attachments': {
    slug: 'messaging/attachments',
    title: 'File Sharing in Chat',
    metaTitle: 'File Sharing in Chat — Clienter Docs',
    metaDescription: 'Send photos, videos, documents, and voice messages in Clienter chat, and find every file shared in a conversation.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Messaging', href: '/docs/messaging' },
      { label: 'Attachments', href: '/docs/messaging/attachments' },
    ],
    sections: [
      {
        id: 'sharing-files',
        heading: 'Sharing files in a conversation',
        level: 2,
        content: 'You can send up to 10 files at once.',
        steps: [
          'Open the conversation.',
          'Click the attach button, or drag the files into the chat.',
          'Wait for the upload to finish.',
          'Add a message if you want to, then send.'
        ]
      },
      {
        id: 'supported-types',
        heading: 'File types and limits',
        level: 2,
        content: 'You can send images, videos, audio, and common documents. Some file types are blocked for safety, including SVG. The largest file you can send depends on your plan, and files count toward your workspace storage. See the pricing page for plan details.'
      },
      {
        id: 'previews',
        heading: 'Previews',
        level: 2,
        content: 'Images and videos open in a viewer inside the chat. Voice messages play in the chat. Other files are downloaded.'
      },
      {
        id: 'managing',
        heading: 'Finding shared files',
        level: 2,
        content: 'Click the name of the chat and open "Media & files" to see everything shared in it. You can also save a file from a client chat to the files of that client.'
      }
    ],
    relatedLinks: [
      { title: 'Task file attachments', href: '/docs/tasks/files' },
      { title: 'Messaging overview', href: '/docs/messaging' },
    ],
  },

  'messaging/portal-chat': {
    slug: 'messaging/portal-chat',
    title: 'Client Portal Messaging',
    metaTitle: 'Client Portal Messaging — Clienter Docs',
    metaDescription: 'Clients can message you from the Clienter client portal, and you reply from Messages. Learn how to turn it on and who can see the chat.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Messaging', href: '/docs/messaging' },
      { label: 'Portal Chat', href: '/docs/messaging/portal-chat' },
    ],
    sections: [
      {
        id: 'what-is-portal-chat',
        heading: 'What is Client Portal messaging?',
        level: 2,
        content: 'Clients who have portal access can write to you from the Messages page of their portal. Their messages arrive in your Messages, next to your team chats.'
      },
      {
        id: 'how-it-works',
        heading: 'How it works',
        level: 2,
        content: 'Each client has one main conversation with your agency. A client can also chat with the team members who work on their projects, and take part in a group if you add them to it.',
        callout: { type: 'info', text: 'The workspace owner can read every conversation that includes a client.' }
      },
      {
        id: 'enabling',
        heading: 'Enabling portal messaging for a client',
        level: 2,
        content: 'Messaging comes with portal access. There is no separate switch for it.',
        steps: [
          'Open the client.',
          'Go to the Client Portal tab.',
          'Turn on portal access and send the client their login.',
          'Click Message on the client page to start the chat.'
        ]
      },
      {
        id: 'notifications',
        heading: 'Notifications for portal messages',
        level: 2,
        content: 'You are notified when a client writes to you, and the client is notified when you reply. See the notifications page for how this works.'
      }
    ],
    faqs: [
      { q: 'Can clients send files?', a: 'Yes. Clients can send files in the same way as your team.' },
      { q: 'Can a team member reply to a client?', a: 'Yes. The workspace owner can add team members to the main conversation with a client.' }
    ],
    relatedLinks: [
      { title: 'Sharing boards with clients', href: '/docs/tasks/sharing' },
      { title: 'Messaging overview', href: '/docs/messaging' },
      { title: 'Notifications', href: '/docs/messaging/notifications' },
    ],
  },

  'messaging/notifications': {
    slug: 'messaging/notifications',
    title: 'Chat Notifications: Push & Email',
    metaTitle: 'Chat Notifications: Push & Email — Clienter Docs',
    metaDescription: 'How Clienter tells you about new chat messages: push notifications first, then an email if a message stays unread for two days.',
    breadcrumbs: [
      { label: 'Docs', href: '/docs' },
      { label: 'Messaging', href: '/docs/messaging' },
      { label: 'Notifications', href: '/docs/messaging/notifications' },
    ],
    sections: [
      {
        id: 'how-it-works',
        heading: 'How notifications work',
        level: 2,
        content: 'When someone messages you, Clienter sends a push notification to the devices where you turned push on. You do not get one for a chat that you have open.'
      },
      {
        id: 'push-notifications',
        heading: 'Push notifications',
        level: 2,
        content: 'Allow notifications when your browser or the mobile app asks. If you blocked them before, allow them again in the settings of your browser or phone.'
      },
      {
        id: 'email-fallback',
        heading: 'Email for unread messages',
        level: 2,
        content: 'If a message stays unread for 48 hours, Clienter sends an email about that conversation. Muted and archived chats are left out. Every email has an unsubscribe link.'
      },
      {
        id: 'customizing',
        heading: 'Turning message notifications off',
        level: 2,
        content: 'You can switch chat notifications on or off for your account.',
        steps: [
          'Open Settings.',
          'Go to Notifications.',
          'Find "New messages" and change the switch.'
        ]
      },
      {
        id: 'per-conversation',
        heading: 'Muting one conversation',
        level: 2,
        content: 'Mute a chat for 8 hours, for a week, or always from its menu in the list. You are still notified if someone mentions you in it.'
      }
    ],
    faqs: [
      { q: 'Can I get SMS notifications?', a: 'No. Clienter uses push notifications and email.' },
      { q: 'Do clients get notifications?', a: 'Yes. Clients get push notifications if they allow them, and an email when a message stays unread for 48 hours.' },
      { q: 'What if I do not get notifications?', a: 'Check that notifications are allowed in your browser or phone settings and that the chat is not muted. If that does not help, email support@clienter.co.in.' }
    ],
    relatedLinks: [
      { title: 'Meeting reminders', href: '/docs/meetings/reminders' },
      { title: 'Messaging overview', href: '/docs/messaging' },
      { title: 'Client portal messaging', href: '/docs/messaging/portal-chat' },
    ],
  },
}
