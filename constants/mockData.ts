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
    date: '2023-10-27',
  },
  {
    id: '2',
    title: 'Work Productivity',
    content: 'Had a very productive day at work. Completed the project milestones and received positive feedback from the team.',
    date: '2023-10-26',
  },
  {
    id: '3',
    title: 'Evening Calm',
    content: 'The evening was peaceful. I read a few chapters of my current book and enjoyed a warm cup of herbal tea.',
    date: '2023-10-25',
  },
];
