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
    content: 'Today I woke up feeling energized. I practiced some meditation and set my intentions for the day. I want to focus on being more present in my meetings.',
    date: '2024-05-20',
  },
  {
    id: '2',
    title: 'Work Project Breakthrough',
    content: 'Finally solved that persistent bug in the authentication flow. It was a simple race condition, but it took hours to track down. Feeling accomplished!',
    date: '2024-05-19',
  },
  {
    id: '3',
    title: 'Evening Walk',
    content: 'Took a long walk through the park this evening. The sunset was beautiful, with hues of orange and purple. It helped clear my head after a busy day.',
    date: '2024-05-18',
  },
  {
    id: '4',
    title: 'Book Recommendations',
    content: 'Started reading "Atomic Habits" by James Clear. It has some really practical advice on how to build small, sustainable habits. Looking forward to applying some of these.',
    date: '2024-05-17',
  },
];
