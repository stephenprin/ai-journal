export interface JournalEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  mood: string;
}

export const MOCK_JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: '1',
    date: '2024-05-20',
    title: 'Morning Reflections',
    content: 'Today I woke up feeling very refreshed. I spent some time meditating and thinking about my goals for the week. I want to focus on being more present in my daily interactions.',
    mood: 'Peaceful',
  },
  {
    id: '2',
    date: '2024-05-19',
    title: 'Productive Workday',
    content: 'Managed to clear out my inbox and finish the big project. It feels great to have that weight off my shoulders. I celebrated with a nice dinner.',
    mood: 'Accomplished',
  },
  {
    id: '3',
    date: '2024-05-18',
    title: 'Rainy Day Thoughts',
    content: 'The rain always makes me feel a bit introspective. I spent the afternoon reading and drinking tea. It was a nice change of pace from the usual hustle.',
    mood: 'Pensive',
  },
  {
    id: '4',
    date: '2024-05-17',
    title: 'Gym and Health',
    content: 'Hit a new personal record at the gym today! Feeling strong and motivated to keep up with my fitness routine. Consistency is key.',
    mood: 'Energetic',
  },
  {
    id: '5',
    date: '2024-05-16',
    title: 'Weekend Planning',
    content: 'Looking forward to the weekend. Planning a small hike with friends. Hope the weather stays clear.',
    mood: 'Excited',
  },
];
