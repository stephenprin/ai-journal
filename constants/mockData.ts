export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
  mood: string;
}

export const mockJournalEntries: JournalEntry[] = [
  {
    id: '1',
    title: 'Morning Reflections',
    content: 'Today I woke up feeling energized. I spent some time meditating and setting my intentions for the day. I want to focus on being more present in my interactions with others.',
    date: '2023-10-27T08:00:00Z',
    mood: 'Energized',
  },
  {
    id: '2',
    title: 'A Productive Afternoon',
    content: 'Managed to clear most of my task list today. It feels great to be on top of things. I also had a really good conversation with a colleague about a new project idea.',
    date: '2023-10-26T15:30:00Z',
    mood: 'Productive',
  },
  {
    id: '3',
    title: 'Thinking about the future',
    content: 'Sometimes I wonder where I will be in five years. There are so many possibilities. I need to start taking more concrete steps towards my long-term goals.',
    date: '2023-10-25T21:00:00Z',
    mood: 'pensive',
  },
  {
    id: '4',
    title: 'Weekend Hike',
    content: 'The hike today was breath-taking. The fresh air and the beautiful views really helped me clear my head. I should do this more often.',
    date: '2023-10-22T12:00:00Z',
    mood: 'Happy',
  },
];
