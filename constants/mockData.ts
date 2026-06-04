export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const mockEntries: JournalEntry[] = [
  {
    id: "1",
    title: "Morning Reflection",
    content: "Today I woke up feeling energized. I spent some time meditating and setting my intentions for the day. I want to focus on being more present and mindful in my interactions.",
    date: "2024-05-20",
  },
  {
    id: "2",
    title: "Learning React Native",
    content: "I spent the afternoon working on a React Native project. It's challenging but rewarding to see the progress. I'm learning more about hooks and state management.",
    date: "2024-05-19",
  },
  {
    id: "3",
    title: "Nature Walk",
    content: "Took a long walk in the park today. The weather was perfect and it was so refreshing to be surrounded by greenery. I feel much more relaxed now.",
    date: "2024-05-18",
  },
];
