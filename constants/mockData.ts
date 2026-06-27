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
    content: "Today I woke up feeling energized. I plan to focus on my coding projects and take a long walk in the evening. The weather is perfect for a bit of outdoor time.",
    date: "2023-10-25",
  },
  {
    id: "2",
    title: "Afternoon Thoughts",
    content: "Had a great lunch with a friend. We discussed some interesting ideas about AI and how it can be used for personal growth. It's fascinating to see how rapidly things are changing.",
    date: "2023-10-24",
  },
  {
    id: "3",
    title: "Late Night Musings",
    content: "The day was productive, but I'm feeling a bit tired now. I should probably head to bed soon. Tomorrow is another day to make progress on my goals.",
    date: "2023-10-23",
  },
  {
    id: "4",
    title: "Weekend Trip Planning",
    content: "Thinking about a short trip to the mountains this weekend. Need to check the weather forecast and pack accordingly. It would be nice to disconnect for a while.",
    date: "2023-10-22",
  },
];
