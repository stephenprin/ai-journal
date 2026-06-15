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
    content: 'Today I woke up feeling refreshed. I spent some time meditating and setting my intentions for the day. I want to focus on being more present and mindful in my interactions with others.',
    date: '2023-10-01',
  },
  {
    id: '2',
    title: 'A Walk in the Park',
    content: 'I took a long walk in the park today. The weather was beautiful, and the leaves are starting to change colors. It was so peaceful to be surrounded by nature.',
    date: '2023-10-02',
  },
  {
    id: '3',
    title: 'Productive Workday',
    content: 'I had a very productive day at work. I managed to finish all my tasks ahead of schedule and even had time to start on a new project. I feel a great sense of accomplishment.',
    date: '2023-10-03',
  },
];
