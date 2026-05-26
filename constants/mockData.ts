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
    content: "Today I woke up feeling energized. I spent some time meditating and setting my intentions for the day. I want to focus on being more present and mindful in my interactions with others.",
    date: "2023-10-27T08:00:00Z",
  },
  {
    id: "2",
    title: "Afternoon Walk",
    content: "Took a long walk in the park today. The leaves are starting to change color, and the air was crisp and refreshing. It was a great way to clear my head and get some exercise.",
    date: "2023-10-26T15:30:00Z",
  },
  {
    id: "3",
    title: "Gratitude Journal",
    content: "Today I am grateful for my health, my family, and my friends. I am also grateful for the opportunity to learn and grow every day.",
    date: "2023-10-25T21:00:00Z",
  },
  {
    id: "4",
    title: "Coding Journey",
    content: "Worked on a new project today. I learned a lot about Tamagui and Expo Router. It's exciting to see everything coming together.",
    date: "2023-10-24T19:45:00Z",
  },
  {
    id: "5",
    title: "Weekend Trip",
    content: "Planned a weekend trip to the mountains. I'm looking forward to some hiking and spending time in nature.",
    date: "2023-10-23T10:15:00Z",
  },
];
