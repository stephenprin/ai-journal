export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const mockEntries: JournalEntry[] = [
  {
    id: "1",
    title: "Reflecting on my morning walk",
    content: "The air was so crisp today. I saw a family of ducks at the pond. It made me realize how important it is to slow down and appreciate the small things in life. I want to make this a daily habit.",
    date: "2024-05-20",
  },
  {
    id: "2",
    title: "New Project Ideas",
    content: "Thinking about starting a new app for plant care. I need something that tracks watering schedules and sunlight exposure. Maybe I can integrate some AI to identify plant diseases from photos.",
    date: "2024-05-19",
  },
  {
    id: "3",
    title: "Books to Read",
    content: "Finished reading 'The Midnight Library'. It was such a thought-provoking book about the choices we make. Next on the list is 'Atomic Habits'. I've heard great things about it.",
    date: "2024-05-18",
  },
];
