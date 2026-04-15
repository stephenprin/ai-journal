export interface JournalEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  mood: string;
  tags: string[];
}

export const mockEntries: JournalEntry[] = [
  {
    id: '1',
    date: '2023-10-27T10:00:00Z',
    title: 'Morning Reflections',
    content: 'Today I woke up feeling very energized. I spent some time meditating and then had a great breakfast.',
    mood: 'Energized',
    tags: ['morning', 'meditation'],
  },
  {
    id: '2',
    date: '2023-10-26T18:30:00Z',
    title: 'Work Stress',
    content: 'Work was quite stressful today. I had a lot of meetings and felt a bit overwhelmed by the end of the day.',
    mood: 'Stressed',
    tags: ['work', 'stress'],
  },
  {
    id: '3',
    date: '2023-10-25T21:00:00Z',
    title: 'Evening Calm',
    content: 'Finished a great book tonight. Feeling very relaxed and ready for sleep.',
    mood: 'Relaxed',
    tags: ['evening', 'reading'],
  },
];
