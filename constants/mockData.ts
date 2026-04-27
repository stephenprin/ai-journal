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
    content: 'Today I woke up early and saw the sunrise. It was absolutely breathtaking. The colors in the sky were vibrant oranges and pinks.',
    date: '2023-10-24',
  },
  {
    id: '2',
    title: 'Thoughts on React Native',
    content: 'Building apps with Expo and Tamagui is so efficient. I love how I can share styles and components across platforms so easily.',
    date: '2023-10-25',
  },
  {
    id: '3',
    title: 'Evening Reflection',
    content: 'Had a productive day at work. Finished the new feature ahead of schedule. Now it\'s time to relax and read a book.',
    date: '2023-10-26',
  },
];
