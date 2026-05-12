export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const mockJournalEntries: JournalEntry[] = [
  {
    id: "1",
    title: "Morning Reflections",
    content: "Today I woke up early and felt a great sense of peace. The sun was just beginning to rise, casting a warm glow over everything. I spent some time meditating and setting my intentions for the day. I want to focus on being more present and appreciative of the small things.",
    date: "2024-03-20T08:00:00Z",
  },
  {
    id: "2",
    title: "Afternoon Walk",
    content: "Took a long walk in the park today. The cherry blossoms are starting to bloom, and the air smells like spring. It was refreshing to step away from the screen and just be in nature for a while. I noticed so many details I usually miss when I'm in a rush.",
    date: "2024-03-20T15:30:00Z",
  },
  {
    id: "3",
    title: "Learning Tamagui",
    content: "Spent the evening diving deeper into Tamagui. It's a powerful tool for building consistent UIs across platforms. I'm really enjoying the theme system and how it simplifies styling. Still a lot to learn, but I'm making progress!",
    date: "2024-03-19T21:00:00Z",
  },
  {
    id: "4",
    title: "New Recipe Success",
    content: "Tried a new recipe for dinner tonight: a spicy Thai green curry. It turned out surprisingly well! The balance of flavors was just right. Cooking can be so therapeutic when you're not in a hurry.",
    date: "2024-03-18T19:45:00Z",
  },
];
