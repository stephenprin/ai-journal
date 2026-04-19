export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
  time: string;
  mood: string;
  tags: string[];
}

export const MOCK_JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: '1',
    title: 'Morning Reflections',
    content: "Today I woke up feeling very refreshed. I spent some time meditating and then had a delicious breakfast. I am looking forward to a productive day ahead.",
    date: '2023-10-27',
    time: '08:00 AM',
    mood: 'Happy',
    tags: ['morning', 'meditation'],
  },
  {
    id: '2',
    title: 'Work Stress',
    content: 'Work was quite stressful today. I had a lot of deadlines to meet and felt overwhelmed at times. I need to find better ways to manage my stress.',
    date: '2023-10-26',
    time: '06:30 PM',
    mood: 'Stressed',
    tags: ['work', 'stress'],
  },
  {
    id: '3',
    title: 'Evening Walk',
    content: 'I went for a long walk this evening. The weather was perfect and I enjoyed the fresh air. It helped me clear my mind and relax.',
    date: '2023-10-25',
    time: '07:45 PM',
    mood: 'Calm',
    tags: ['walk', 'evening'],
  },
  {
    id: '4',
    title: 'New Project Idea',
    content: "I had a great idea for a new project today. I am excited to start working on it and see where it leads. It is related to AI and journaling.",
    date: '2023-10-24',
    time: '02:15 PM',
    mood: 'Excited',
    tags: ['project', 'idea', 'AI'],
  },
];
