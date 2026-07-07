export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const mockEntries: JournalEntry[] = [
  {
    id: "1",
    title: "Reflections on a Sunny Afternoon",
    content: "Today the weather was absolutely beautiful. I spent some time in the park, just watching the world go by. It reminded me of the importance of slowing down and appreciating the small things.",
    date: "2024-03-20",
  },
  {
    id: "2",
    title: "Coding Journey: Tamagui Exploration",
    content: "Diving deep into Tamagui today. The styling system is quite powerful, though it has a bit of a learning curve. I really like how it handles themes and responsive design.",
    date: "2024-03-19",
  },
  {
    id: "3",
    title: "A Quiet Morning",
    content: "Woke up early and enjoyed a cup of coffee while the house was still quiet. There's something magical about those early hours before the day truly begins.",
    date: "2024-03-18",
  },
];
