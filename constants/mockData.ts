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
    content: 'Today I woke up feeling refreshed. I plan to focus on my coding projects and take a walk in the park.',
    date: '2023-10-27T08:00:00Z',
  },
  {
    id: '2',
    title: 'Work Progress',
    content: 'Made significant progress on the AI integration. The new models are performing better than expected.',
    date: '2023-10-26T17:30:00Z',
  },
  {
    id: '3',
    title: 'Evening Gratitude',
    content: 'Grateful for the support from my teammates. We solved a tricky bug that had been bothering us for days.',
    date: '2023-10-25T21:00:00Z',
  },
];
