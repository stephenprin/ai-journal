export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const mockEntries: JournalEntry[] = [
  {
    id: "1",
    title: "Reflections on a Sunny Afternoon",
    content: "Today was exceptionally bright. I spent most of the afternoon by the park, just watching the world go by. It's moments like these that make me realize how important it is to slow down and appreciate the simple things.",
    date: "2023-10-25",
  },
  {
    id: "2",
    title: "New Project Kickoff",
    content: "We started the new AI project today. The team is energized, and the possibilities seem endless. I'm excited to see where this journey takes us, especially with the new tech stack we're using.",
    date: "2023-10-24",
  },
  {
    id: "3",
    title: "Learning Tamagui",
    content: "Spent the morning diving deep into Tamagui's styling system. It's quite powerful, though there's definitely a learning curve. I love how it handles themes and tokens.",
    date: "2023-10-23",
  },
  {
    id: "4",
    title: "Rainy Day Musings",
    content: "The sound of rain against the window is so soothing. It's the perfect weather for curling up with a good book and a warm cup of tea. Feeling very introspective today.",
    date: "2023-10-22",
  },
];
