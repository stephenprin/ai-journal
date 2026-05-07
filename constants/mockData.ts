export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const mockEntries: JournalEntry[] = [
  {
    id: "1",
    title: "Reflections on a Sunny Morning",
    content: "Today I woke up feeling refreshed. The sun was streaming through the window, and I spent a quiet hour reading by the garden. It's moments like these that remind me of the importance of slowing down.",
    date: "2024-03-20T08:30:00Z",
  },
  {
    id: "2",
    title: "The Challenges of New Beginnings",
    content: "Starting a new project is always daunting. Today was full of planning and some initial setbacks, but I'm excited about the potential. Learning to embrace the uncertainty is part of the process.",
    date: "2024-03-19T18:45:00Z",
  },
  {
    id: "3",
    title: "City Walks and Coffee",
    content: "Explored a new neighborhood today. Found a hidden gem of a coffee shop that had the best oat milk latte. The bustle of the city felt energizing today rather than overwhelming.",
    date: "2024-03-18T14:20:00Z",
  },
];
