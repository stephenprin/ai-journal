export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const MOCK_JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: '1',
    title: 'Morning Reflections',
    content: 'Today I woke up feeling energized. I spent some time meditating and setting my intentions for the day. I want to focus on being more present and mindful in my interactions with others.',
    date: '2023-10-01',
  },
  {
    id: '2',
    title: 'Evening Thoughts',
    content: 'The day was quite productive. I managed to finish the project I was working on. I feel a sense of accomplishment. I also took a long walk in the park, which helped me clear my head.',
    date: '2023-10-02',
  },
  {
    id: '3',
    title: 'Weekend Adventures',
    content: 'Spent the weekend hiking with friends. The weather was perfect, and the views were breathtaking. It was a great way to disconnect from technology and reconnect with nature.',
    date: '2023-10-05',
  },
  {
    id: '4',
    title: 'Gratitude Journal',
    content: 'Today I am grateful for the support of my family and friends. I am also grateful for the opportunity to learn and grow every day. Small things like a good cup of coffee also bring me joy.',
    date: '2023-10-07',
  },
];
