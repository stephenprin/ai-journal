export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
  mood: string;
  tags: string[];
}

export const mockJournalEntries: JournalEntry[] = [
  {
    id: "1",
    title: "A Productive Monday",
    content: "Today was exceptionally productive. I managed to clear my inbox and finish the design for the new journal feature. Feeling great about the progress!",
    date: "2024-03-25",
    mood: "Happy",
    tags: ["work", "productivity"],
  },
  {
    id: "2",
    title: "Rainy Afternoon Reflections",
    content: "It's been raining all day. It gave me some time to think about my long-term goals. I need to focus more on my personal projects this year.",
    date: "2024-03-24",
    mood: "Thoughtful",
    tags: ["personal", "goals"],
  },
  {
    id: "3",
    title: "Hiking at Sunrise",
    content: "Woke up at 5 AM to catch the sunrise at the peak. The view was absolutely breathtaking. Definitely worth the early start.",
    date: "2024-03-23",
    mood: "Inspired",
    tags: ["nature", "health"],
  },
  {
    id: "4",
    title: "Book Club Meeting",
    content: "Discussed 'The Alchemist' today. It's interesting how everyone had a different takeaway. Looking forward to the next book.",
    date: "2024-03-22",
    mood: "Social",
    tags: ["books", "hobby"],
  },
];
