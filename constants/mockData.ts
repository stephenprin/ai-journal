export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const MOCK_ENTRIES: JournalEntry[] = [
  {
    id: "1",
    title: "Reflections on a Sunny Afternoon",
    content: "Today the weather was absolutely beautiful. I spent some time in the park and felt a great sense of peace. It's moments like these that remind me to stay present and appreciate the small things.",
    date: "2023-10-25T14:30:00Z",
  },
  {
    id: "2",
    title: "Learning Tamagui",
    content: "I started diving into Tamagui today. The styling system is quite powerful, though there's definitely a learning curve. I love how it handles themes and tokens.",
    date: "2023-10-24T09:15:00Z",
  },
  {
    id: "3",
    title: "Coffee and Code",
    content: "There's nothing quite like a fresh cup of coffee and a clean codebase. I managed to refactor the authentication flow today, which feels like a big win.",
    date: "2023-10-23T10:00:00Z",
  },
  {
    id: "4",
    title: "Midnight Thoughts",
    content: "Sometimes I find it hard to switch off my brain at night. Journaling helps to get those thoughts out of my head and onto paper (or screen).",
    date: "2023-10-22T23:45:00Z",
  },
];
