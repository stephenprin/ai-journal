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
    content: "Today was exceptionally beautiful. The sun was shining, and I spent a few hours reading in the park. It's amazing how much a little Vitamin D and fresh air can improve your mood.",
    date: "2024-05-15T14:30:00Z",
  },
  {
    id: "2",
    title: "Project Milestone Reached",
    content: "Finally finished the core module for the new app. It's been a long week of debugging, but seeing everything come together makes it all worth it. Next step: UI polish.",
    date: "2024-05-14T18:45:00Z",
  },
  {
    id: "3",
    title: "Thinking about the Future",
    content: "I've been contemplating where I want to be in five years. There are so many possibilities, and sometimes it's overwhelming. I need to focus on small, consistent steps.",
    date: "2024-05-12T09:15:00Z",
  },
  {
    id: "4",
    title: "The Perfect Cup of Coffee",
    content: "I tried a new brewing technique this morning with some Ethiopian beans. The floral notes were incredible. It's the small things that make life grand.",
    date: "2024-05-10T08:00:00Z",
  },
];
