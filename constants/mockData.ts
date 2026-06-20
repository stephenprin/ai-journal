export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const MOCK_ENTRIES: JournalEntry[] = [
  {
    id: "1",
    title: "Reflections on a Productive Day",
    content:
      "Today was exceptionally productive. I managed to clear my entire to-do list and even started on some tasks for next week. The weather was beautiful, which definitely helped my mood.",
    date: "2023-10-27",
  },
  {
    id: "2",
    title: "The Rainy Afternoon",
    content:
      "It's been raining all afternoon. There's something so peaceful about the sound of raindrops against the window. I spent the time reading a new book and sipping on some Earl Grey tea.",
    date: "2023-10-26",
  },
  {
    id: "3",
    title: "A New Beginning",
    content:
      "Started a new project today. It's exciting but also a bit daunting. I'm looking forward to seeing where this journey takes me. Spent most of the morning brainstorming and sketching out ideas.",
    date: "2023-10-25",
  },
  {
    id: "4",
    title: "Morning Walk Thoughts",
    content:
      "Took a long walk this morning. The air was crisp and the autumn leaves are starting to turn beautiful shades of gold and crimson. It gave me some much-needed perspective on my current challenges.",
    date: "2023-10-24",
  },
];
