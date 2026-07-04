export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const MOCK_ENTRIES: JournalEntry[] = [
  {
    id: "1",
    title: "Reflections on Morning Meditation",
    content: "Today's meditation was particularly profound. I found myself focusing on the rhythm of my breath and the stillness of the room. It's amazing how just ten minutes of silence can set the tone for the entire day. I feel more centered and ready to tackle whatever comes my way.",
    date: "2023-10-25",
  },
  {
    id: "2",
    title: "Hiking the North Trail",
    content: "The weather was perfect for a hike. The air was crisp, and the leaves were just starting to change colors. I reached the summit in about two hours and was rewarded with a breathtaking view of the valley. It's days like these that remind me of the beauty of nature.",
    date: "2023-10-24",
  },
  {
    id: "3",
    title: "Learning React Native",
    content: "Diving deeper into Expo and Tamagui today. The more I learn, the more I appreciate the power of these tools. Building cross-platform apps has never felt more intuitive. I'm excited to see where this journey takes me.",
    date: "2023-10-23",
  },
  {
    id: "4",
    title: "Exploring New Coffee Shops",
    content: "Visited a new cafe called 'The Roasted Bean' downtown. Their pour-over was exceptional, and the atmosphere was very conducive to getting some work done. I'll definitely be coming back here again soon.",
    date: "2023-10-22",
  },
];
