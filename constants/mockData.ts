export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const MOCK_JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: "1",
    title: "Morning Reflection",
    content: "Today I woke up feeling refreshed. I spent some time meditating and planning my day. I'm excited about the new project I'm starting.",
    date: "2023-10-27T08:30:00Z",
  },
  {
    id: "2",
    title: "Afternoon Walk",
    content: "Took a long walk in the park today. The leaves are changing colors and the air is crisp. It was very peaceful and helped me clear my head.",
    date: "2023-10-26T15:45:00Z",
  },
  {
    id: "3",
    title: "Coding Breakthrough",
    content: "Finally figured out that bug that's been bothering me for days! It was a simple typo in the configuration file. Feeling very accomplished now.",
    date: "2023-10-25T20:15:00Z",
  },
  {
    id: "4",
    title: "Weekly Review",
    content: "Reflecting on the past week. I've made good progress on my goals, but I need to focus more on my health and getting enough sleep.",
    date: "2023-10-22T10:00:00Z",
  },
];
