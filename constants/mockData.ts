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
    content: 'Today I woke up feeling refreshed and ready to tackle the day. I spent some time meditating and setting my intentions.',
    date: '2023-10-25',
  },
  {
    id: '2',
    title: 'Walk in the Park',
    content: 'The autumn leaves are beautiful this year. I saw a squirrel burying nuts for the winter. It was very peaceful.',
    date: '2023-10-24',
  },
  {
    id: '3',
    title: 'New Recipe',
    content: 'Tried making a vegan lasagna tonight. It turned out much better than expected! The cashew ricotta is a game changer.',
    date: '2023-10-23',
  },
];
