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
    content: "Today I woke up feeling energized. I spent some time meditating and then had a healthy breakfast. I'm looking forward to a productive day.",
    date: "2024-03-20T08:30:00Z",
  },
  {
    id: "2",
    title: "Afternoon Walk",
    content: "I took a long walk in the park this afternoon. The weather was beautiful, and the cherry blossoms are starting to bloom. It was very peaceful.",
    date: "2024-03-19T15:45:00Z",
  },
  {
    id: "3",
    title: "Coding Breakthrough",
    content: "Finally solved that tricky bug in the journal app! It was a simple typo, but it took me hours to find. Feeling accomplished.",
    date: "2024-03-18T22:15:00Z",
  },
  {
    id: "4",
    title: "New Recipe",
    content: "Tried a new recipe for dinner tonight: vegan lasagna. It turned out surprisingly well! I'll definitely be making this again.",
    date: "2024-03-17T19:00:00Z",
  },
];
