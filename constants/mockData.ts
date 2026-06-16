export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const mockEntries: JournalEntry[] = [
  {
    id: '1',
    title: 'A Beautiful Morning',
    content: 'Today I woke up early and saw the sunrise. It was a beautiful sight and I felt very peaceful.',
    date: '2024-05-20',
  },
  {
    id: '2',
    title: 'Learning Tamagui',
    content: 'I spent the afternoon learning about Tamagui and how to use it in my Expo projects. It seems like a very powerful tool.',
    date: '2024-05-19',
  },
  {
    id: '3',
    title: 'Rainy Day Thoughts',
    content: 'It has been raining all day. I stayed inside and read a book. Sometimes rainy days are the most productive.',
    date: '2024-05-18',
  },
];
