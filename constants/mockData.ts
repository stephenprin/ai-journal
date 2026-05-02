export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const MOCK_ENTRIES: JournalEntry[] = [
  {
    id: '1',
    title: 'A Beautiful Morning',
    content: 'Today I woke up early and saw the sunrise. It was breathtakingly beautiful. The colors in the sky were like a painting.',
    date: '2023-10-25',
  },
  {
    id: '2',
    title: 'Productive Work Day',
    content: 'I managed to finish all my tasks for the day ahead of schedule. Feeling very accomplished.',
    date: '2023-10-24',
  },
  {
    id: '3',
    title: 'Reflections on AI',
    content: 'Spent some time thinking about how AI is changing the world. It is both exciting and a bit scary at the same time.',
    date: '2023-10-23',
  },
];
