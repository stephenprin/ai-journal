export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const mockJournalEntries: JournalEntry[] = [
  {
    id: '1',
    title: 'A Beautiful Morning',
    content: 'Today I woke up early and saw the sunrise. It was a peaceful moment that reminded me of the simple joys in life. I spent some time meditating and then had a delicious breakfast.',
    date: '2023-05-01',
  },
  {
    id: '2',
    title: 'Productive Work Day',
    content: 'I managed to finish all my tasks for the day and even started working on a new project. Feeling accomplished and motivated to keep the momentum going.',
    date: '2023-05-02',
  },
  {
    id: '3',
    title: 'Thinking about the future',
    content: "Spent the evening reflecting on my long-term goals. It's important to take a step back every once in a while and make sure I'm still on the right track.",
    date: '2023-05-03',
  },
];
