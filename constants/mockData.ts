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
    date: '2023-10-27',
  },
  {
    id: '2',
    title: 'Work Project Finished',
    content: 'Finally finished the big project at work. It was a lot of effort but the results are worth it.',
    date: '2023-10-26',
  },
  {
    id: '3',
    title: 'Walk in the Park',
    content: 'Took a long walk in the park this afternoon. The autumn leaves are starting to turn colors.',
    date: '2023-10-25',
  },
];
