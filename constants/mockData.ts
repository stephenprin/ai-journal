export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
}

export const MOCK_ENTRIES: JournalEntry[] = [
  {
    id: '1',
    title: 'Morning Reflection',
    content: 'Today I woke up feeling refreshed and ready to take on the day. I had a great cup of coffee and spent some time meditating.',
    date: '2024-05-20',
  },
  {
    id: '2',
    title: 'Work Project Update',
    content: 'Started working on the new UI components for the dashboard. Tamagui is proving to be very flexible for our needs.',
    date: '2024-05-19',
  },
  {
    id: '3',
    title: 'Evening Walk',
    content: 'Took a long walk in the park today. The weather was perfect and I saw a beautiful sunset.',
    date: '2024-05-18',
  },
];
