export interface JournalEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  mood: string;
}

export const mockEntries: JournalEntry[] = [
  {
    id: '1',
    date: '2023-10-27',
    title: 'A Productive Day',
    content: 'Today I managed to finish all my tasks and even had time for a walk in the park.',
    mood: '😊',
  },
  {
    id: '2',
    date: '2023-10-26',
    title: 'Feeling Inspired',
    content: 'I read a great book today that gave me several new ideas for my project.',
    mood: '💡',
  },
  {
    id: '3',
    date: '2023-10-25',
    title: 'Rainy Afternoon',
    content: 'The rain made me feel a bit cozy. I spent the afternoon drinking tea and writing.',
    mood: '☕',
  },
];
