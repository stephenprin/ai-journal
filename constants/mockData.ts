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
    content: "Today I woke up feeling very energized. I spent some time meditating and then had a great breakfast. I'm looking forward to the rest of the day.",
    date: "2024-06-08T08:30:00Z",
  },
  {
    id: "2",
    title: "Midday Thoughts",
    content: "Work has been quite productive today. I've finished a major task and now I'm taking a short break to clear my head.",
    date: "2024-06-08T12:45:00Z",
  },
  {
    id: "3",
    title: "Evening Wrap-up",
    content: "Ended the day with a nice walk in the park. It's important to disconnect and enjoy nature every once in a while.",
    date: "2024-06-08T20:15:00Z",
  },
  {
    id: "4",
    title: "New Project Ideas",
    content: "Had some interesting ideas for a new project tonight. I'll need to flesh them out more tomorrow.",
    date: "2024-06-07T22:00:00Z",
  },
];
