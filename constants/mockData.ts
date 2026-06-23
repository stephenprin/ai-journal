export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const mockJournalEntries: JournalEntry[] = [
  {
    id: '1',
    title: 'Morning Reflections',
    content: 'Today I woke up early and felt a great sense of peace. The sun was just starting to rise, and the world felt quiet. I spent some time meditating and setting my intentions for the day. I want to focus on being present and grateful for the small things.',
    date: '2023-10-27T08:00:00Z',
  },
  {
    id: '2',
    title: 'Workout Session',
    content: 'Had a great workout today! Focused on strength training and felt really strong. It\'s amazing how much better I feel after moving my body. I need to make sure I stay consistent with this routine.',
    date: '2023-10-26T17:30:00Z',
  },
  {
    id: '3',
    title: 'Thoughts on the New Project',
    content: 'Started working on a new project at work today. It\'s a bit overwhelming at first, but I\'m excited about the possibilities. I need to break down the tasks into manageable steps and stay focused.',
    date: '2023-10-25T14:15:00Z',
  },
  {
    id: '4',
    title: 'Evening Wind-down',
    content: 'Spent the evening reading a book and listening to some soft music. It was a nice way to relax after a busy day. I\'m looking forward to a good night\'s sleep.',
    date: '2023-10-24T21:45:00Z',
  },
];
