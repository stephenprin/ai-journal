export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const mockEntries: JournalEntry[] = [
  {
    id: "1",
    title: "A Peaceful Morning",
    content:
      "Today I woke up early and enjoyed a cup of coffee while watching the sunrise. It was a perfect start to the day.",
    date: "2024-05-10",
  },
  {
    id: "2",
    title: "Productive Work Session",
    content:
      "Managed to clear my inbox and finish the design for the new feature. Feeling very accomplished.",
    date: "2024-05-11",
  },
  {
    id: "3",
    title: "Evening Walk",
    content:
      "Took a long walk in the park. The cherry blossoms are in full bloom and look absolutely stunning.",
    date: "2024-05-12",
  },
];
