export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const MOCK_ENTRIES: JournalEntry[] = [
  {
    id: "1",
    title: "Reflections on a Sunny Afternoon",
    content: "Today was exceptionally bright. I spent most of it in the park, thinking about the future and how much I've grown this past year. The trees were vibrant, and the air felt crisp.",
    date: "2024-05-20",
  },
  {
    id: "2",
    title: "New Project Ideas",
    content: "I've been brainstorming some new ideas for the AI journal. Maybe I can add some sentiment analysis to help users track their moods over time? Need to look into some APIs.",
    date: "2024-05-19",
  },
  {
    id: "3",
    title: "Morning Routine",
    content: "Started the day with some light stretching and a cup of green tea. It really makes a difference in my focus levels. I should try to make this a daily habit.",
    date: "2024-05-18",
  },
];
