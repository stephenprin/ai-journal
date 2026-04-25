export interface JournalEntry {
  id: string;
  title: string;
  date: string;
  content: string;
  mood: string;
}

export const mockJournalEntries: JournalEntry[] = [
  {
    id: "1",
    title: "A Peaceful Morning",
    date: "2024-05-20",
    content: "Today I woke up early and enjoyed a quiet cup of coffee on the porch. The birds were singing, and it felt like a great start to the day. I spent some time meditating and setting my intentions for the week.",
    mood: "Happy",
  },
  {
    id: "2",
    title: "Busy Day at Work",
    date: "2024-05-19",
    content: "Meetings back to back. It was exhausting but productive. I managed to finish the report that was due next week. Looking forward to a relaxing evening.",
    mood: "Tired",
  },
  {
    id: "3",
    title: "Weekend Hiking Trip",
    date: "2024-05-18",
    content: "The trail was steep but the view from the top was absolutely breathtaking. I'm so glad I decided to go. Nature always helps me clear my head and feel more grounded.",
    mood: "Inspired",
  },
  {
    id: "4",
    title: "Trying a New Recipe",
    date: "2024-05-17",
    content: "I tried making homemade pasta for the first time. It was a bit of a mess, but it tasted delicious! Definitely something I'll try again.",
    mood: "Creative",
  },
  {
    id: "5",
    title: "Quiet Rainy Evening",
    date: "2024-05-16",
    content: "It's been raining all day. I stayed in, read a book, and listened to the rain against the window. It was very cozy and peaceful.",
    mood: "Calm",
  },
];
