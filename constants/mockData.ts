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
    content: 'Today I woke up feeling refreshed. I spent some time meditating and setting my intentions for the day. I want to focus on being more present and grateful for the small things.',
    date: '2023-10-25T08:30:00Z',
  },
  {
    id: '2',
    title: 'A Productive Afternoon',
    content: 'Finished most of my tasks early today. It feels great to be ahead of schedule. I even had time for a short walk in the park, which helped clear my mind.',
    date: '2023-10-24T15:45:00Z',
  },
  {
    id: '3',
    title: 'Evening Gratitude',
    content: 'Grateful for the wonderful dinner I had with friends tonight. We laughed a lot and shared some great stories. It is important to cherish these moments of connection.',
    date: '2023-10-23T21:15:00Z',
  },
  {
    id: '4',
    title: 'Thoughts on the New Project',
    content: 'Started working on a new project today. I am excited about the possibilities but also a bit nervous. There is a lot to learn, but I am ready for the challenge.',
    date: '2023-10-22T10:00:00Z',
  },
  {
    id: '5',
    title: 'Weekend Hike',
    content: 'Had an amazing hike today. The views from the top were breathtaking. It was a tough climb, but definitely worth it. I feel so energized and connected to nature.',
    date: '2023-10-21T14:20:00Z',
  },
];
