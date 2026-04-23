export interface JournalEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  mood: string;
  tags: string[];
}

export const mockEntries: JournalEntry[] = [
  {
    id: "1",
    date: "2024-05-20",
    title: "Morning Reflection",
    content: "Today I woke up feeling very refreshed. The sun was shining through the window and I felt a sense of peace. I want to carry this feeling throughout the day.",
    mood: "Happy",
    tags: ["morning", "reflection", "peace"],
  },
  {
    id: "2",
    date: "2024-05-19",
    title: "Productive Afternoon",
    content: "Finished most of my tasks early. I managed to get through the entire backlog of emails and even started on the new project proposal. Feeling accomplished.",
    mood: "Productive",
    tags: ["work", "accomplishment"],
  },
  {
    id: "3",
    date: "2024-05-18",
    title: "Evening Thoughts",
    content: "Went for a long walk this evening. The air was cool and the city lights were beautiful. It helped me clear my mind after a busy week.",
    mood: "Calm",
    tags: ["walk", "evening", "mindfulness"],
  },
  {
    id: "4",
    date: "2024-05-17",
    title: "Challenging Day",
    content: "Today was a bit tough. Things didn't go as planned at work, and I felt quite stressed. But I'm home now and trying to relax.",
    mood: "Stressed",
    tags: ["work", "stress", "honest"],
  },
  {
    id: "5",
    date: "2024-05-16",
    title: "Gratitude Journal",
    content: "Grateful for: 1. Good coffee 2. A call from an old friend 3. Finding a new book to read.",
    mood: "Grateful",
    tags: ["gratitude", "positive"],
  },
];
