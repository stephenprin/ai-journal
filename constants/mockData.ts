export interface JournalEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  mood: string;
}

export const MOCK_ENTRIES: JournalEntry[] = [
  {
    id: '1',
    date: '2023-10-27',
    title: 'Morning Reflections',
    content: 'Today I woke up feeling very refreshed. I spent some time meditating and thinking about my goals for the week. The weather is beautiful outside, which always helps my mood.',
    mood: 'Happy',
  },
  {
    id: '2',
    date: '2023-10-26',
    title: 'Productive Workday',
    content: 'Had a very productive day at work. Finished two major tasks that were pending for a while. Feeling a sense of accomplishment.',
    mood: 'Productive',
  },
  {
    id: '3',
    date: '2023-10-25',
    title: 'Quiet Evening',
    content: 'Spent the evening reading a new book. It was very peaceful. I should make more time for reading, it really helps me unwind.',
    mood: 'Calm',
  },
  {
    id: '4',
    date: '2023-10-24',
    title: 'Rainy Day Blues',
    content: 'It has been raining all day. Feeling a bit sluggish and unmotivated. Hope tomorrow is brighter.',
    mood: 'Melancholy',
  },
  {
    id: '5',
    date: '2023-10-23',
    title: 'New Project Start',
    content: 'Started working on a new coding project today. Excited about the possibilities and the new things I will learn.',
    mood: 'Excited',
  },
];
