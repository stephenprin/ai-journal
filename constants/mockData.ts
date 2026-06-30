export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const mockJournalEntries: JournalEntry[] = [
  {
    id: '1',
    title: 'Morning Reflections',
    content: 'Today I woke up feeling refreshed. I spent some time meditating and thinking about my goals for the week.',
    date: '2023-10-25',
  },
  {
    id: '2',
    title: 'Work Project Progress',
    content: 'Made some great progress on the new feature today. The Tamagui integration is going smoothly.',
    date: '2023-10-24',
  },
  {
    id: '3',
    title: 'Evening Thoughts',
    content: 'Reflecting on the challenges of today. Learning to stay calm under pressure is a skill I\'m actively working on.',
    date: '2023-10-23',
  },
];
