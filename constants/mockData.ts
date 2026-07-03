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
    content: "Today I woke up feeling energized. I practiced meditation for 10 minutes and had a healthy breakfast. I'm looking forward to working on my new project.",
    date: "2023-10-27T08:30:00Z",
  },
  {
    id: "2",
    title: "Walk in the Park",
    content: "The weather was beautiful today. I went for a long walk in the park and saw many colorful leaves. It's truly autumn now.",
    date: "2023-10-26T15:45:00Z",
  },
  {
    id: "3",
    title: "Learning React Native",
    content: "Spent the afternoon diving deeper into React Native and Tamagui. I love how easy it is to build beautiful interfaces with these tools.",
    date: "2023-10-25T20:15:00Z",
  },
  {
    id: "4",
    title: "Coffee Shop Session",
    content: "Worked from my favorite coffee shop today. The atmosphere was perfect for focusing. I finished two major tasks on my to-do list.",
    date: "2023-10-24T14:00:00Z",
  },
  {
    id: "5",
    title: "Evening Thoughts",
    content: "Thinking about the importance of consistency. Small steps every day lead to big results over time. Staying committed to my goals.",
    date: "2023-10-23T22:30:00Z",
  },
];
