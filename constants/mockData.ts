export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const mockJournalEntries: JournalEntry[] = [
  {
    id: '1',
    title: 'A Beautiful Sunrise',
    content: 'Today I woke up early to watch the sunrise at the beach. The sky was filled with shades of pink and orange. It was a truly magical experience that made me feel so connected to nature.',
    date: '2023-10-25',
  },
  {
    id: '2',
    title: 'Productive Morning',
    content: 'Started my day with a great workout and a healthy breakfast. I managed to clear my inbox and finish the report ahead of schedule. Feeling very accomplished!',
    date: '2023-10-24',
  },
  {
    id: '3',
    title: 'Evening Reflection',
    content: 'Spent some time tonight thinking about my goals for the next year. It was helpful to write them down and see everything clearly. I feel motivated to keep pushing forward.',
    date: '2023-10-23',
  },
  {
    id: '4',
    title: 'Weekend Hike',
    content: 'Went on a long hike in the mountains today. The fresh air and the stunning views were exactly what I needed to recharge my batteries. Nature is the best therapy.',
    date: '2023-10-22',
  },
  {
    id: '5',
    title: 'New Recipe Success',
    content: 'Tried a new recipe for dinner tonight: a spicy Thai curry. It turned out even better than I expected! Cooking can be so rewarding when things go right.',
    date: '2023-10-21',
  },
];
