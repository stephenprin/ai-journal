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
    content: 'Today I woke up feeling energized. I spent some time meditating and planning my day. I want to focus on being more productive and staying positive.',
    date: '2024-05-20T08:00:00Z',
  },
  {
    id: '2',
    title: 'Project Update',
    content: 'Started working on the new AI journal project. The Tamagui integration is going well, and the paper theme looks great. Need to implement the history screen next.',
    date: '2024-05-19T14:30:00Z',
  },
  {
    id: '3',
    title: 'Evening Walk',
    content: 'Took a long walk in the park this evening. The weather was perfect, and it helped me clear my head after a busy day of coding.',
    date: '2024-05-18T19:15:00Z',
  },
  {
    id: '4',
    title: 'Learning React Native',
    content: 'Deep diving into Expo Router and Clerk authentication. Its fascinating how much faster development is with these tools.',
    date: '2024-05-17T11:00:00Z',
  },
];
