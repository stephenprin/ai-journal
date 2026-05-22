export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const mockEntries: JournalEntry[] = [
  {
    id: '1',
    title: 'Morning Reflections',
    content: 'Today I woke up feeling refreshed and ready to take on the day. I had a great breakfast and spent some time meditating.',
    date: '2024-05-20',
  },
  {
    id: '2',
    title: 'Work Productivity',
    content: 'Managed to complete all my tasks for the day ahead of schedule. The new focus technique is really working wonders.',
    date: '2024-05-21',
  },
  {
    id: '3',
    title: 'Evening Thoughts',
    content: 'Had a wonderful dinner with friends. It was great to catch up and share some laughs. Feeling grateful for my support system.',
    date: '2024-05-22',
  },
];
