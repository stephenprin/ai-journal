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
    content: 'Today I woke up feeling refreshed and ready to take on the day. I spent some time meditating and setting my intentions.',
    date: '2023-10-27',
  },
  {
    id: '2',
    title: 'A Productive Afternoon',
    content: 'I managed to clear my inbox and finish the first draft of the project proposal. It feels good to be ahead of schedule.',
    date: '2023-10-26',
  },
  {
    id: '3',
    title: 'Evening Thoughts',
    content: 'Watched a beautiful sunset today. It reminded me to appreciate the small things in life.',
    date: '2023-10-25',
  },
];
