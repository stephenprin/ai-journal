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
    content: "Today I woke up feeling energized. I spent some time meditating and setting my intentions for the day. I want to focus on being more present in my interactions with others.",
    date: "2023-10-25T08:30:00Z",
  },
  {
    id: "2",
    title: "Project Milestone",
    content: "Finally finished the first draft of the project proposal! It was a lot of work, but I'm proud of what I've accomplished. Now it's time to gather feedback and make refinements.",
    date: "2023-10-24T17:15:00Z",
  },
  {
    id: "3",
    title: "Evening Walk",
    content: "Took a long walk in the park this evening. The autumn colors are so beautiful right now. It was nice to disconnect from technology and just enjoy nature.",
    date: "2023-10-23T19:45:00Z",
  },
  {
    id: "4",
    title: "Learning New Things",
    content: "Started learning about Tamagui today. It seems like a powerful tool for building consistent and performant UI across different platforms. I'm excited to dive deeper into it.",
    date: "2023-10-22T14:20:00Z",
  },
  {
    id: "5",
    title: "Weekend Trip Plans",
    content: "Planning a quick getaway for the weekend. Thinking about heading to the mountains for some hiking and fresh air. Need to check the weather forecast and book a place to stay.",
    date: "2023-10-21T11:00:00Z",
  },
];
