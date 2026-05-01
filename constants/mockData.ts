export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const mockJournalEntries: JournalEntry[] = [
  {
    id: '1',
    title: 'A Beautiful Morning',
    content: 'Woke up early today and the sun was shining through the window. Felt a great sense of peace.',
    date: '2023-10-27',
  },
  {
    id: '2',
    title: 'Reflections on Work',
    content: 'Had a productive day at the office. Managed to clear most of my backlog and started a new project.',
    date: '2023-10-26',
  },
  {
    id: '3',
    title: 'Late Night Thoughts',
    content: 'Sometimes I wonder where all the time goes. Another year is almost over.',
    date: '2023-10-25',
  },
];
