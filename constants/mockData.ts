export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const mockEntries: JournalEntry[] = [
  {
    id: "1",
    title: "Morning Reflections",
    content: "Today I woke up feeling energized. I spent some time meditating and setting my intentions for the day. I want to focus on being more present and mindful in my interactions with others.",
    date: "2024-06-01",
  },
  {
    id: "2",
    title: "Late Night Thoughts",
    content: "It was a busy day at work. I managed to finish the big project I was working on. Now I'm just relaxing and listening to some music before bed. I feel a sense of accomplishment.",
    date: "2024-06-02",
  },
  {
    id: "3",
    title: "Weekend Trip",
    content: "We went hiking this morning. The weather was perfect and the views were breath-taking. It's so nice to get away from the city and spend some time in nature.",
    date: "2024-06-03",
  },
];
