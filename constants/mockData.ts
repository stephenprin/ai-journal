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
    content: 'Today I woke up feeling energized. I practiced meditation for 15 minutes and felt a sense of calm that stayed with me through the morning. The coffee was particularly good today.',
    date: '2025-05-10',
  },
  {
    id: '2',
    title: 'Work Project Milestones',
    content: 'Finally finished the major feature for the client. It took longer than expected but the results are solid. Team feedback has been positive. Looking forward to the next challenge.',
    date: '2025-05-09',
  },
  {
    id: '3',
    title: 'Evening Thoughts',
    content: 'Spent some time reading in the park. The weather is starting to get warmer. I should try to do this more often as it really helps me clear my head after a long day.',
    date: '2025-05-08',
  },
];
