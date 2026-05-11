export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const MOCK_ENTRIES: JournalEntry[] = [
  {
    id: "1",
    title: "Morning Reflections",
    content: "Today I woke up feeling energized. I spent some time meditating and setting my intentions for the day. I want to focus on being more present and mindful in my interactions with others.",
    date: "2023-10-01",
  },
  {
    id: "2",
    title: "A Productive Afternoon",
    content: "Finished the design for the new journal app. It's looking really clean and I'm excited to start implementing the history screens. I think the paper theme adds a nice touch of warmth.",
    date: "2023-10-02",
  },
  {
    id: "3",
    title: "Evening Thoughts",
    content: "Reflecting on the progress I've made this week. I'm proud of how I handled a challenging situation at work. I stayed calm and communicated effectively, which led to a positive outcome.",
    date: "2023-10-03",
  },
  {
    id: "4",
    title: "Weekend Trip Plans",
    content: "Planning a hiking trip for the upcoming weekend. I'm looking forward to spending some time in nature and disconnecting from technology for a bit. It will be a good chance to recharge.",
    date: "2023-10-04",
  },
];
