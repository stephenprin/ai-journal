export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
  mood?: string;
}

export const mockJournalEntries: JournalEntry[] = [
  {
    id: '1',
    title: 'Morning Reflections',
    content: 'Today I woke up feeling energized. I practiced some mindfulness and planned my day. The weather is beautiful and I am looking forward to my meetings.',
    date: '2023-10-25T08:30:00Z',
    mood: 'Happy'
  },
  {
    id: '2',
    title: 'Deep Work Session',
    content: 'Spent four hours focusing on the new architecture. It was challenging but productive. I think I found a way to optimize the data flow significantly.',
    date: '2023-10-24T15:45:00Z',
    mood: 'Focused'
  },
  {
    id: '3',
    title: 'Evening Thoughts',
    content: 'Had a long walk in the park. It helped me clear my head. Reflecting on the week so far, I am grateful for the progress I have made on my personal projects.',
    date: '2023-10-23T20:15:00Z',
    mood: 'Calm'
  },
  {
    id: '4',
    title: 'Rainy Afternoon',
    content: 'It started raining today. I stayed indoors and read a book. It was very cozy. I also spent some time sketching some ideas for the next feature.',
    date: '2023-10-22T14:20:00Z',
    mood: 'Cozy'
  }
];
