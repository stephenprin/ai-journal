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
    content: 'Today I woke up early and saw the sunrise. It was absolutely breathtaking. The colors in the sky were unlike anything I have seen before.',
    date: '2024-03-20',
  },
  {
    id: '2',
    title: 'Project Milestone',
    content: 'Finally finished the core features of the AI journal app. It feels great to see everything coming together. Tamagui is a joy to work with!',
    date: '2024-03-19',
  },
  {
    id: '3',
    title: 'Thoughts on the Future',
    content: 'I have been thinking a lot about where AI is headed. It is both exciting and a bit scary. I hope we can use it to truly benefit humanity.',
    date: '2024-03-18',
  },
];
