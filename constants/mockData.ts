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
    content: "Today I woke up feeling energized. I practiced mindfulness and set my intentions for the day.",
    date: "2023-10-27T08:00:00Z",
  },
  {
    id: "2",
    title: "Midday Productivity",
    content: "Finished a major project milestone. Feeling accomplished and ready for the next challenge.",
    date: "2023-10-27T13:30:00Z",
  },
  {
    id: "3",
    title: "Evening Wind Down",
    content: "Spent some time reading a new book. It's important to disconnect and relax before sleep.",
    date: "2023-10-27T21:00:00Z",
  },
  {
    id: "4",
    title: "Weekend Trip Plans",
    content: "Thinking about visiting the mountains this weekend. I need some fresh air and nature.",
    date: "2023-10-26T15:00:00Z",
  },
];
