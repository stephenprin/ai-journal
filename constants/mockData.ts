export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const mockEntries: JournalEntry[] = [
  {
    id: '1',
    title: 'A Beautiful Sunrise',
    content: 'Today I woke up early and saw the most beautiful sunrise. The sky was painted with shades of pink and orange.',
    date: '2024-05-01',
  },
  {
    id: '2',
    title: 'Learning Tamagui',
    content: 'Spent the afternoon dive deep into Tamagui. It\'s a powerful UI kit for React Native and Web.',
    date: '2024-05-02',
  },
  {
    id: '3',
    title: 'Rainy Afternoon',
    content: 'It\'s been raining all day. Perfect weather for reading a book and sipping some tea.',
    date: '2024-05-03',
  },
];
