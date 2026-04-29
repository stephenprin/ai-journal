export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const mockEntries: JournalEntry[] = [
  {
    id: '1',
    title: 'A Beautiful Morning',
    content: 'Started the day with a fresh cup of coffee and a walk in the park. The sun was shining bright...',
    date: '2023-10-27',
  },
  {
    id: '2',
    title: 'Deep Thoughts',
    content: 'Reflecting on the progress made this month. It has been quite a journey, full of learning and growth...',
    date: '2023-10-26',
  },
  {
    id: '3',
    title: 'Productive Day',
    content: 'Managed to clear most of my backlog today. Feeling very accomplished and ready for the weekend!',
    date: '2023-10-25',
  },
];
