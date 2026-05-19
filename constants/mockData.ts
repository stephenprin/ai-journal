export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const mockJournalEntries: JournalEntry[] = [
  {
    id: '1',
    title: 'Morning Reflection',
    content: 'Today I woke up feeling refreshed. I want to focus on being more productive and kind to myself.',
    date: '2023-10-01',
  },
  {
    id: '2',
    title: 'Workout Progress',
    content: 'Had a great session at the gym. Hit a new personal best on bench press!',
    date: '2023-10-02',
  },
  {
    id: '3',
    title: 'Evening Thoughts',
    content: 'Thinking about the project at work. It is challenging but I am learning a lot.',
    date: '2023-10-03',
  },
];
