// One guide page per calendar platform. The "find your link" steps match the
// in-app guide in ROCIs Schedule (cal_guide_* strings); keep them in step.

export interface CalendarGuide {
  slug: string;
  /** Brand name, as the platform writes it. */
  name: string;
  kind: 'school' | 'calendar';
  title: string;
  description: string;
  /** Where to get the private calendar link, one step per item. */
  steps: string[];
  /** Extra notes for this platform. */
  notes?: string[];
}

export const calendarGuides: CalendarGuide[] = [
  {
    slug: 'add-canvas-calendar-to-phone',
    name: 'Canvas',
    kind: 'school',
    title: 'Add your Canvas calendar to your phone',
    description: 'Copy your Canvas Calendar Feed link and get your classes, assignments and due dates on your phone: in ROCIs Schedule, Google Calendar or the iPhone Calendar.',
    steps: [
      'Open Calendar in Canvas.',
      'At the bottom of the sidebar, select Calendar Feed.',
      'Copy the link.',
    ],
    notes: [
      'The feed includes the courses you are enrolled in and their assignment due dates.',
    ],
  },
  {
    slug: 'add-moodle-calendar-to-phone',
    name: 'Moodle',
    kind: 'school',
    title: 'Add your Moodle calendar to your phone',
    description: 'Export your Moodle calendar as a link and get your course events and assignment deadlines on your phone, kept up to date.',
    steps: [
      'Open Calendar, then Import or export calendars.',
      'Choose Export calendar, then All events and a time range.',
      'Select Get calendar URL and copy it.',
    ],
    notes: [
      'Pick "Recent and next 60 days" or a custom range if your school offers one; a longer range shows more of the semester.',
      'ROCIs Schedule can also import Moodle assignments straight from the Moodle calendar.',
    ],
  },
  {
    slug: 'add-google-classroom-calendar-to-phone',
    name: 'Google Classroom',
    kind: 'school',
    title: 'Add your Google Classroom calendar to your phone',
    description: 'Google Classroom keeps each class in Google Calendar. Copy its secret iCal address and get your class deadlines on any phone.',
    steps: [
      'Classroom keeps each class in Google Calendar: open Google Calendar on a computer, then Settings.',
      'Pick the class calendar on the left.',
      'Under Integrate calendar, copy the Secret address in iCal format.',
    ],
    notes: [
      'If your school account blocks the secret address, ask your school\'s admin, or add the class calendar to Google Calendar on your phone instead.',
    ],
  },
  {
    slug: 'add-blackboard-calendar-to-phone',
    name: 'Blackboard',
    kind: 'school',
    title: 'Add your Blackboard calendar to your phone',
    description: 'Get the Blackboard calendar link and see your course events and due dates on your phone, updated when your school changes them.',
    steps: [
      'Open Calendar in Blackboard.',
      'Open the calendar settings and choose Share calendar (Get external calendar link in older versions).',
      'Copy the link.',
    ],
  },
  {
    slug: 'add-brightspace-calendar-to-phone',
    name: 'Brightspace (D2L)',
    kind: 'school',
    title: 'Add your Brightspace (D2L) calendar to your phone',
    description: 'Subscribe to your Brightspace calendar and get your course events and due dates on your phone, in ROCIs Schedule or your phone\'s calendar.',
    steps: [
      'Open Calendar in Brightspace.',
      'Select Subscribe.',
      'Copy the link it shows.',
    ],
  },
  {
    slug: 'add-google-calendar-to-rocis-schedule',
    name: 'Google Calendar',
    kind: 'calendar',
    title: 'Use a Google Calendar as your class timetable',
    description: 'Copy a Google Calendar\'s secret iCal address and turn it into a weekly timetable with assignment reminders in ROCIs Schedule.',
    steps: [
      'Open Google Calendar on a computer, then Settings.',
      'Pick the calendar on the left.',
      'Under Integrate calendar, copy the Secret address in iCal format.',
    ],
  },
  {
    slug: 'add-outlook-calendar-to-phone',
    name: 'Outlook',
    kind: 'calendar',
    title: 'Add your Outlook calendar to your phone',
    description: 'Publish an Outlook calendar as an ICS link and get it on any phone, or turn it into a timetable in ROCIs Schedule.',
    steps: [
      'In Outlook on the web, open Settings, Calendar, Shared calendars.',
      'Under Publish a calendar, pick the calendar and Can view all details, then Publish.',
      'Copy the ICS link.',
    ],
    notes: [
      'Some school and work accounts turn publishing off. If you do not see Publish a calendar, ask your IT team.',
    ],
  },
  {
    slug: 'add-icloud-calendar-to-android',
    name: 'Apple iCloud',
    kind: 'calendar',
    title: 'Add your iCloud calendar to Android or the web',
    description: 'Make an iCloud calendar public, copy its link, and see it on Android, in Google Calendar or in ROCIs Schedule.',
    steps: [
      'In the Calendar app, open Calendars and tap the info button next to a calendar.',
      'Turn on Public Calendar.',
      'Tap Share Link and copy it.',
    ],
    notes: [
      'A public link can be opened by anyone who has it. Share it with no one else.',
    ],
  },
];
