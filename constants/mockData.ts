export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const mockEntries: JournalEntry[] = [
  {
    id: '1',
    title: 'Morning Reflections',
    content: 'Today I woke up feeling energized. I spent some time meditating and planning my day. The sun is shining and it feels like it will be a productive day.',
    date: '2024-05-20',
  },
  {
    id: '2',
    title: 'Evening Thoughts',
    content: 'Wrapped up a long day of coding. I made significant progress on the journal app. It is satisfying to see the components coming together.',
    date: '2024-05-19',
  },
  {
    id: '3',
    title: 'Weekend Hike',
    content: 'Went on a beautiful hike in the mountains. The air was fresh and the views were breathtaking. Nature always helps me clear my head.',
    date: '2024-05-18',
  },
  {
    id: '4',
    title: 'Learning React Native',
    content: 'Diving deep into Expo Router and Tamagui today. The learning curve is there, but the developer experience is quite smooth.',
    date: '2024-05-17',
  },
];
