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
    title: 'A Productive Day',
    content: 'Today I managed to finish all my tasks ahead of schedule. I felt very focused and energized throughout the day.',
    date: '2023-10-27T10:00:00Z',
    mood: 'Happy',
  },
  {
    id: '2',
    title: 'Reflections on the Park',
    content: 'Took a long walk in the park today. The leaves are starting to turn beautiful shades of orange and red. It was very peaceful.',
    date: '2023-10-26T15:30:00Z',
    mood: 'Calm',
  },
  {
    id: '3',
    title: 'Thinking about the Future',
    content: 'I spent some time today thinking about where I want to be in five years. It is both exciting and a bit daunting.',
    date: '2023-10-25T21:00:00Z',
    mood: 'Thoughtful',
  },
];
