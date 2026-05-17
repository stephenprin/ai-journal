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
    content: 'Today I woke up feeling energized. I practiced some meditation and had a great cup of coffee.',
    date: '2023-10-27',
  },
  {
    id: '2',
    title: 'Productive Workday',
    content: 'Finished the major feature I was working on. The team was happy with the progress.',
    date: '2023-10-26',
  },
  {
    id: '3',
    title: 'Evening Walk',
    content: 'Took a long walk in the park. The autumn leaves are starting to fall, and the air was crisp.',
    date: '2023-10-25',
  },
];
