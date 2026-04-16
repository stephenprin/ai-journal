export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
  mood?: string;
}

export const MOCK_JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: "1",
    title: "A Productive Morning",
    content: "Today I woke up early and managed to finish all my tasks before noon. I feel very accomplished and ready for the rest of the week.",
    date: "2023-10-25T08:30:00Z",
    mood: "Happy",
  },
  {
    id: "2",
    title: "Walk in the Park",
    content: "The weather was perfect for a stroll. I saw some beautiful autumn leaves and even a few squirrels gathering nuts for winter.",
    date: "2023-10-24T15:45:00Z",
    mood: "Peaceful",
  },
  {
    id: "3",
    title: "Learning Something New",
    content: "Started diving into Tamagui today. It's quite different from what I'm used to, but the performance and styling capabilities are impressive.",
    date: "2023-10-23T19:20:00Z",
    mood: "Curious",
  },
  {
    id: "4",
    title: "Rainy Afternoon",
    content: "It's been pouring outside all day. A good excuse to stay in, make some hot chocolate, and catch up on some reading.",
    date: "2023-10-22T14:10:00Z",
    mood: "Cozy",
  },
  {
    id: "5",
    title: "Thoughtful Reflection",
    content: "Taking some time to think about my goals for the next month. It's important to pause and recalibrate every once in a while.",
    date: "2023-10-21T21:00:00Z",
    mood: "Reflective",
  },
];
