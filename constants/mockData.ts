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
    content: "Today I woke up feeling very productive. I want to focus on completing my React projects and learning more about Tamagui styling. The weather is beautiful today, which helps with my mood.",
    date: "2023-10-25",
  },
  {
    id: "2",
    title: "Late Night Thoughts",
    content: "Sometimes I wonder about the future of AI in software engineering. It's fascinating how much tools have evolved. I need to keep practicing and staying updated with the latest trends.",
    date: "2023-10-24",
  },
  {
    id: "3",
    title: "Weekend Trip",
    content: "Went for a hike today. The fresh air was exactly what I needed. Nature has a way of resetting your perspective on things that seem stressful during the week.",
    date: "2023-10-22",
  },
];
