export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const mockEntries: JournalEntry[] = [
  {
    id: "1",
    title: "Morning Reflection",
    content: "Today I woke up feeling energized. I spent some time meditating and setting my intentions for the day. I want to focus on being more present in my interactions with others.",
    date: "2023-10-27",
  },
  {
    id: "2",
    title: "Productive Afternoon",
    content: "Managed to clear most of my to-do list today. The new productivity technique I tried seems to be working well. I should keep it up.",
    date: "2023-10-26",
  },
  {
    id: "3",
    title: "Quiet Evening",
    content: "Had a peaceful evening reading a book and listening to some soft music. It was a great way to unwind after a busy day.",
    date: "2023-10-25",
  },
  {
    id: "4",
    title: "Gratitude Journal",
    content: "Today I am grateful for the support of my friends and family. Their encouragement means a lot to me.",
    date: "2023-10-24",
  },
  {
    id: "5",
    title: "Weekly Review",
    content: "Looking back at the week, I've made some good progress on my goals. There are still some areas to improve, but overall I'm happy with how things are going.",
    date: "2023-10-23",
  },
];
