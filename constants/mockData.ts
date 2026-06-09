export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const MOCK_ENTRIES: JournalEntry[] = [
  {
    id: '1',
    title: 'Morning Reflections',
    content: 'Today I woke up feeling refreshed. I spent some time meditating and thinking about my goals for the week. I want to focus on being more present in my daily activities.',
    date: '2023-10-27',
  },
  {
    id: '2',
    title: 'Work Project Progress',
    content: 'Made significant progress on the new feature today. The implementation of the authentication flow is coming along nicely. I still need to refine the error handling.',
    date: '2023-10-26',
  },
  {
    id: '3',
    title: 'Evening Walk',
    content: 'The weather was perfect for a walk this evening. The autumn colors are beautiful right now. It was a great way to clear my head after a busy day.',
    date: '2023-10-25',
  },
  {
    id: '4',
    title: 'New Recipe Attempt',
    content: 'Tried a new recipe for dinner tonight - a spicy Thai curry. It turned out much better than expected! I will definitely be making this again.',
    date: '2023-10-24',
  },
  {
    id: '5',
    title: 'Weekend Trip Planning',
    content: 'Started looking into places to visit for the upcoming long weekend. Thinking about heading to the mountains for some hiking and fresh air.',
    date: '2023-10-23',
  },
];
