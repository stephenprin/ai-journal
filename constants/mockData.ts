export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const mockEntries: JournalEntry[] = [
  {
    id: "1",
    title: "Morning in Tokyo",
    content: "The sunrise over the skyscrapers was breathtaking. I had the most amazing ramen for breakfast near Tsukiji market. Exploring the city feels like stepping into the future.",
    date: "2024-03-20",
  },
  {
    id: "2",
    title: "Quiet Afternoon",
    content: "Spent the day reading at a small cafe in Shimokitazawa. The atmosphere was so cozy and the coffee was perfect. Sometimes doing nothing is the best thing to do.",
    date: "2024-03-21",
  },
  {
    id: "3",
    title: "Kyoto Temple Walk",
    content: "Walked through the Fushimi Inari-taisha. The thousands of torii gates are truly a sight to behold. I feel so at peace in this historic city.",
    date: "2024-03-22",
  },
];
