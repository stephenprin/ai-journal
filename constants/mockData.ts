export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const MOCK_JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: '1',
    title: 'A Beautiful Sunrise',
    content: 'Today I woke up early and saw the most amazing sunrise. The sky was painted with shades of pink and orange.',
    date: '2023-10-01',
  },
  {
    id: '2',
    title: 'Productive Work Day',
    content: 'Managed to finish all my tasks for the week. Feeling very accomplished and ready for the weekend.',
    date: '2023-10-05',
  },
  {
    id: '3',
    title: 'Coffee Shop Musings',
    content: 'Spent the afternoon at my favorite coffee shop. The aroma of freshly ground beans is so comforting.',
    date: '2023-10-10',
  },
];
