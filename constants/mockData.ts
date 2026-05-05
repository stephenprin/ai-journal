export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const MOCK_JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: '1',
    title: 'First Entry',
    content: 'This is my first journal entry. Today was a great day!',
    date: '2023-10-01',
  },
  {
    id: '2',
    title: 'Reflections',
    content: 'Thinking about the project progress. It is going well.',
    date: '2023-10-02',
  },
  {
    id: '3',
    title: 'Future Plans',
    content: 'I want to learn more about Tamagui and Expo Router.',
    date: '2023-10-03',
  },
];
