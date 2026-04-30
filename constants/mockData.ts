export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const MOCK_ENTRIES: JournalEntry[] = [
  {
    id: '1',
    title: 'A Beautiful Sunrise',
    content: 'Today I woke up early and saw the most beautiful sunrise. The sky was filled with hues of orange and pink. It was a peaceful moment that made me feel grateful for a new day.',
    date: '2023-10-25',
  },
  {
    id: '2',
    title: 'Productive Morning',
    content: 'I managed to finish all my tasks before noon today. It feels great to be so productive. I should try to keep this momentum going for the rest of the week.',
    date: '2023-10-26',
  },
  {
    id: '3',
    title: 'Walk in the Park',
    content: 'Took a long walk in the park this afternoon. The autumn leaves are starting to fall, and the air was crisp. It was exactly what I needed to clear my head.',
    date: '2023-10-27',
  },
];
