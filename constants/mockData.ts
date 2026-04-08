export interface JournalEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  mood: string;
}

export const MOCK_JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: "1",
    date: "2023-10-27T10:00:00Z",
    title: "A productive morning",
    content: "Today I woke up early and finished my coding task. I feel great about the progress I made on the AI journal app.",
    mood: "😊",
  },
  {
    id: "2",
    date: "2023-10-26T18:30:00Z",
    title: "Walk in the park",
    content: "Took a long walk today. The autumn leaves are beautiful. It helped me clear my head after a long day of meetings.",
    mood: "🌳",
  },
  {
    id: "3",
    date: "2023-10-25T22:15:00Z",
    title: "Late night thoughts",
    content: "Thinking about the future of AI and how it will change the way we live. It is both exciting and a bit scary.",
    mood: "🤔",
  },
  {
    id: "4",
    date: "2023-10-24T08:00:00Z",
    title: "Rainy Tuesday",
    content: "It is pouring outside. Good day to stay in, drink tea, and read a book. I finished 'Project Hail Mary' today. Amazing read!",
    mood: "🌧️",
  },
];
