export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const MOCK_JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: '1',
    title: 'A Beautiful Morning',
    content: 'Today I woke up early and saw the sunrise. It was absolutely breathtaking. I felt so at peace and ready to take on the day.',
    date: '2024-05-10',
  },
  {
    id: '2',
    title: 'Productive Day at Work',
    content: 'Finished all my tasks ahead of schedule today. My boss was really impressed with the progress on the new project. Feeling accomplished!',
    date: '2024-05-11',
  },
  {
    id: '3',
    title: 'Evening Walk',
    content: 'Took a long walk in the park this evening. The weather was perfect. It helped me clear my head after a busy day.',
    date: '2024-05-12',
  },
];
