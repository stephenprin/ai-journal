export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const MOCK_JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: '1',
    title: 'Morning Reflections',
    content: 'Today I woke up feeling refreshed. I spent some time meditating and thinking about my goals for the week. The sun was shining through the window, and it felt like a fresh start.',
    date: '2023-10-01',
  },
  {
    id: '2',
    title: 'Work Project Milestone',
    content: 'Finally finished the first phase of the AI integration project. It was challenging, but the results are promising. Celebrated with a nice cup of coffee.',
    date: '2023-10-02',
  },
  {
    id: '3',
    title: 'Evening Walk',
    content: 'Took a long walk in the park this evening. The autumn colors are starting to show. It was a great way to decompress after a busy day.',
    date: '2023-10-03',
  },
  {
    id: '4',
    title: 'Reading "Atomic Habits"',
    content: 'Started reading Atomic Habits today. Really liking the concept of 1% improvements. I want to start applying this to my daily routine.',
    date: '2023-10-05',
  },
];
