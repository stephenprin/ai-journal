export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const mockEntries: JournalEntry[] = [
  {
    id: '1',
    title: 'Morning Reflection',
    content: 'Today I woke up feeling refreshed. I spent some time meditating and then had a healthy breakfast. I am ready to take on the day!',
    date: '2023-10-27',
  },
  {
    id: '2',
    title: 'Work Project Progress',
    content: 'Made significant progress on the new feature today. The implementation of the dashboard is coming along nicely.',
    date: '2023-10-26',
  },
  {
    id: '3',
    title: 'Evening Walk',
    content: 'Took a long walk in the park this evening. The autumn colors are beautiful right now.',
    date: '2023-10-25',
  },
];
