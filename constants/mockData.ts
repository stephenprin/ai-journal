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
    content: 'Today I woke up feeling refreshed and ready to take on the world. I spent some time meditating and then had a delicious breakfast of avocado toast and coffee.',
    date: '2023-10-27',
  },
  {
    id: '2',
    title: 'Work Productivity',
    content: 'I had a very productive day at work today. I managed to clear my inbox and finish a major project that has been hanging over my head for weeks.',
    date: '2023-10-26',
  },
  {
    id: '3',
    title: 'Evening Relaxing',
    content: 'After a long day, I relaxed by watching a movie and reading a book. It was a nice way to unwind before bed.',
    date: '2023-10-25',
  },
  {
    id: '4',
    title: 'Weekend Adventures',
    content: 'Went on a hike this weekend and it was beautiful. The weather was perfect and the views were stunning.',
    date: '2023-10-23',
  },
];
