export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
  mood: string;
}

export const mockEntries: JournalEntry[] = [
  {
    id: '1',
    title: 'A Productive Morning',
    content: 'Today I woke up early and managed to finish all my tasks before noon. It feels great to be ahead of schedule.',
    date: '2023-10-25',
    mood: '😊',
  },
  {
    id: '2',
    title: 'Evening Walk',
    content: 'Took a long walk in the park this evening. The autumn leaves are beautiful right now.',
    date: '2023-10-24',
    mood: '🍂',
  },
  {
    id: '3',
    title: 'Reflections on Learning',
    content: 'Spent some time today learning about new React features. It\'s exciting to see how the ecosystem is evolving.',
    date: '2023-10-23',
    mood: '🧠',
  },
  {
    id: '4',
    title: 'New Recipe',
    content: 'Tried a new recipe for dinner tonight. It turned out much better than I expected!',
    date: '2023-10-22',
    mood: '🍳',
  },
  {
    id: '5',
    title: 'Weekend Relaxation',
    content: 'Just had a quiet weekend at home, catching up on some reading and resting.',
    date: '2023-10-21',
    mood: '😴',
  },
];
