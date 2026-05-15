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
    content: 'Today I woke up early and saw the sunrise. It was breathtaking and filled me with peace.',
    date: '2024-03-20',
  },
  {
    id: '2',
    title: 'Productive Workday',
    content: 'Managed to clear my inbox and finish the big project. Feeling very accomplished!',
    date: '2024-03-19',
  },
  {
    id: '3',
    title: 'Rainy Afternoon Reflections',
    content: 'The rain is pouring outside. It is the perfect weather for some tea and a good book. I am thinking about my goals for the next month.',
    date: '2024-03-18',
  },
];
