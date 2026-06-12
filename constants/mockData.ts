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
    content: "Today I woke up feeling very productive. I want to focus on completing my project and spending some time in nature. The weather is beautiful.",
    date: "2024-03-20",
  },
  {
    id: "2",
    title: "Coding Journey",
    content: "Learning Tamagui and Expo Router has been a great experience. I really like how easy it is to create cross-platform apps with these tools.",
    date: "2024-03-19",
  },
  {
    id: "3",
    title: "Weekend Trip",
    content: "Had a wonderful time at the mountains. The fresh air and quiet environment were exactly what I needed to recharge my batteries.",
    date: "2024-03-17",
  },
  {
    id: "4",
    title: "Reading 'The Alchemist'",
    content: "Just finished reading 'The Alchemist'. It's a truly inspiring story about following your dreams and listening to your heart.",
    date: "2024-03-15",
  },
];
